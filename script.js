// The page script. One page object holds the review state. The page's own controls and
// the assistant's actions call the same methods, so both follow the same rules.
import { ANSWERS, ANSWER_LABELS, LIMITS, SECTIONS } from "./rubric.js";

const CLEAR = "clear";
const MAX_NOTE = 200;
const WEIGHT = { yes: 1, partly: 0.5, no: 0, unsure: 0 };
// Order in which open points are listed: the clearest gaps first.
const GAP_ORDER = ["no", "unsure", "unanswered", "partly"];

export class App {
  /** The one page object. The actions module imports it from here. */
  static page = null;

  /**
   * Build the page object and draw the page. Called once, at the bottom of this file.
   */
  constructor() {
    this.answers = new Map();
    this.notes = new Map();
    this.version = 0;
    this.controls = new Map();
    this.sectionLabels = new Map();
    this.buildForm();
    this.buildLimits();
    this.buildOverview();
    document.getElementById("copy-btn").addEventListener("click", this.onCopy.bind(this));
    document.getElementById("reset-btn").addEventListener("click", this.onReset.bind(this));
    this.render();
  }

  /** @return {string[]} Every question id, for the action schemas. */
  static questionIds() {
    return SECTIONS.flatMap((section) => section.questions.map((question) => question.id));
  }

  /** @return {string[]} Every section id, for the action schemas. */
  static sectionIds() {
    return SECTIONS.map((section) => section.id);
  }

  /** Draw one select and one note field for each question. */
  buildForm() {
    const host = document.getElementById("sections");
    SECTIONS.forEach((section, index) => {
      const box = document.createElement("details");
      box.className = "rubric-section";
      box.id = `section-${section.id}`;
      box.open = index === 0;
      const summary = document.createElement("summary");
      const heading = document.createElement("h3");
      heading.textContent = section.title;
      const label = document.createElement("p");
      label.className = "section-coverage";
      this.sectionLabels.set(section.id, label);
      summary.append(heading, label);
      const brief = document.createElement("p");
      brief.className = "section-brief";
      brief.textContent = section.brief;
      box.append(summary, brief);
      for (const question of section.questions) {
        box.append(this.buildQuestion(question));
      }
      host.append(box);
    });
  }

  /**
   * Draw one question with its answer menu and note field.
   * @param {object} question A rubric question.
   * @return {Element} The row.
   */
  buildQuestion(question) {
    const row = document.createElement("div");
    row.className = "question";
    const text = document.createElement("p");
    text.className = "question-text";
    text.textContent = question.text;
    const select = document.createElement("select");
    select.setAttribute("aria-label", question.text);
    const blank = document.createElement("option");
    blank.value = CLEAR;
    blank.textContent = "Not answered";
    select.append(blank);
    for (const answer of ANSWERS) {
      const option = document.createElement("option");
      option.value = answer;
      option.textContent = ANSWER_LABELS[answer];
      select.append(option);
    }
    select.addEventListener("change", this.onAnswer.bind(this, question.id, select));
    const note = document.createElement("input");
    note.type = "text";
    note.maxLength = MAX_NOTE;
    note.placeholder = "Where is the evidence? (optional)";
    note.setAttribute("aria-label", `Note for: ${question.text}`);
    note.addEventListener("change", this.onNote.bind(this, question.id, note));
    const fields = document.createElement("div");
    fields.className = "question-row";
    fields.append(select, note);
    const why = document.createElement("details");
    why.className = "question-why";
    const whyLabel = document.createElement("summary");
    whyLabel.textContent = "Why it matters, and what to have ready";
    const whyText = document.createElement("p");
    whyText.textContent = `Why it matters: ${question.why}`;
    const readyText = document.createElement("p");
    readyText.textContent = `Have ready: ${question.ready}`;
    why.append(whyLabel, whyText, readyText);
    row.append(text, fields, why);
    this.controls.set(question.id, { select, note });
    return row;
  }

  /** Draw one row per section for the overview next to the title, each linking to its section. */
  buildOverview() {
    this.overview = new Map();
    const list = document.getElementById("section-overview");
    for (const section of SECTIONS) {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = `#section-${section.id}`;
      link.textContent = section.title;
      const meter = document.createElement("div");
      meter.className = "meter";
      const fill = document.createElement("span");
      meter.append(fill);
      const pct = document.createElement("span");
      pct.className = "pct";
      item.append(link, meter, pct);
      list.append(item);
      this.overview.set(section.id, { fill, pct });
    }
  }

  /**
   * Copy the open points as plain text. Nothing leaves the browser.
   * @return {string} The text that was copied, so it can be checked.
   */
  copyText() {
    const state = this.getState();
    const lines = [`Open points (${state.answeredCount} of ${state.questionCount} answered)`];
    for (const point of state.openPoints) {
      lines.push(`- [${point.answer}] ${point.question}`);
    }
    return lines.join("\n");
  }

  /** Handle the copy button. */
  onCopy() {
    const status = document.getElementById("copy-status");
    const text = this.copyText();
    if (typeof navigator === "undefined" || !navigator.clipboard) {
      status.textContent = "Copying is not available in this browser.";
      return;
    }
    navigator.clipboard.writeText(text).then(
      () => { status.textContent = "Copied."; },
      () => { status.textContent = "Could not copy. Select the open points above instead."; },
    );
  }

  /** List what the tool does not do, from the same source the assistant reads. */
  buildLimits() {
    const list = document.getElementById("limits");
    for (const limit of LIMITS) {
      const item = document.createElement("li");
      item.textContent = limit;
      list.append(item);
    }
  }

  /**
   * Handle a change of an answer menu.
   * @param {string} id The question id.
   * @param {Element} select The menu.
   */
  onAnswer(id, select) {
    this.showOutcome(this.setAnswers([{ id, answer: select.value }]));
  }

  /**
   * Handle a change of a note field.
   * @param {string} id The question id.
   * @param {Element} input The field.
   */
  onNote(id, input) {
    this.showOutcome(this.setAnswers([{ id, note: input.value }]));
  }

  /** Handle the reset button: ask first, as the assistant's dialog would. */
  onReset() {
    const check = this.checkReset({ expectedVersion: this.version });
    if (!check.ok) {
      this.showOutcome(check);
      return;
    }
    if (typeof window !== "undefined" && !window.confirm("Clear all your answers and notes? This cannot be undone.")) {
      return;
    }
    this.showOutcome(this.resetReview({ expectedVersion: this.version }));
  }

  /**
   * Show a refusal in the status line, and put the page back in step when it refused.
   * @param {object} outcome A result from an operation.
   */
  showOutcome(outcome) {
    if (!outcome.ok) {
      document.getElementById("review-status").textContent = outcome.reason;
      this.render();
    }
  }

  /**
   * Count the answers of one section.
   * @param {object} section A rubric section.
   * @return {object} Counts and coverage.
   */
  sectionStats(section) {
    const counts = { yes: 0, partly: 0, no: 0, unsure: 0, unanswered: 0 };
    for (const question of section.questions) {
      counts[this.answers.get(question.id) ?? "unanswered"] += 1;
    }
    const total = section.questions.length;
    const score = counts.yes * WEIGHT.yes + counts.partly * WEIGHT.partly;
    return { total, ...counts, coveragePercent: Math.round((score / total) * 100) };
  }

  /**
   * List the open points, clearest gaps first.
   * @return {object[]} Question id, section, text and answer for each answer that is not "yes".
   */
  gaps() {
    const open = [];
    for (const section of SECTIONS) {
      for (const question of section.questions) {
        const answer = this.answers.get(question.id) ?? "unanswered";
        if (answer !== "yes") {
          open.push({ id: question.id, section: section.id, question: question.text, answer });
        }
      }
    }
    // Array.sort is stable, so section order is kept inside each group.
    return open.sort((a, b) => GAP_ORDER.indexOf(a.answer) - GAP_ORDER.indexOf(b.answer));
  }

  /**
   * Return the review as plain data: questions, the founder's answers, counts and open
   * points. It copies, never returns live objects.
   * @return {object} The state.
   */
  getState() {
    const sections = [];
    let score = 0;
    let total = 0;
    let answered = 0;
    for (const section of SECTIONS) {
      const stats = this.sectionStats(section);
      score += stats.yes * WEIGHT.yes + stats.partly * WEIGHT.partly;
      total += stats.total;
      answered += stats.total - stats.unanswered;
      sections.push({
        id: section.id,
        title: section.title,
        counts: { yes: stats.yes, partly: stats.partly, no: stats.no, unsure: stats.unsure, unanswered: stats.unanswered },
        coveragePercent: stats.coveragePercent,
        questions: section.questions.map((question) => ({
          id: question.id,
          text: question.text,
          answer: this.answers.get(question.id) ?? "unanswered",
          note: this.notes.get(question.id) ?? "",
        })),
      });
    }
    return {
      version: this.version,
      answeredCount: answered,
      questionCount: total,
      overallCoveragePercent: Math.round((score / total) * 100),
      coverageMeaning: "Share of the questions the founder answered yes (partly counts half). It measures how much of this checklist is in place by the founder's own account. It is not a rating of the business.",
      answerChoices: ANSWERS,
      sections,
      openPoints: this.gaps(),
      limits: [...LIMITS],
    };
  }

  /**
   * Return the full guide for one section: why each question matters and what to have ready.
   * @param {string} sectionId A section id.
   * @return {object} The guide, or {ok: false, reason, field}.
   */
  getSectionGuide(sectionId) {
    const section = SECTIONS.find((candidate) => candidate.id === sectionId);
    if (!section) {
      return { ok: false, reason: `Unknown section "${sectionId}".`, field: "sectionId" };
    }
    return {
      ok: true,
      id: section.id,
      title: section.title,
      brief: section.brief,
      questions: section.questions.map((question) => ({
        id: question.id,
        text: question.text,
        why: question.why,
        ready: question.ready,
        answer: this.answers.get(question.id) ?? "unanswered",
        note: this.notes.get(question.id) ?? "",
      })),
    };
  }

  /**
   * Check a list of answers without changing anything.
   * @param {object[]} entries Each with id, and answer and/or note.
   * @return {object} {ok: true} or {ok: false, reason, field}.
   */
  checkAnswers(entries) {
    if (!Array.isArray(entries) || entries.length === 0) {
      return { ok: false, reason: "Give at least one answer.", field: "entries" };
    }
    const ids = App.questionIds();
    for (const entry of entries) {
      if (!ids.includes(entry.id)) {
        return { ok: false, reason: `Unknown question "${entry.id}".`, field: "id" };
      }
      if (entry.answer === undefined && entry.note === undefined) {
        return { ok: false, reason: `Question "${entry.id}" has neither an answer nor a note.`, field: "answer" };
      }
      if (entry.answer !== undefined && entry.answer !== CLEAR && !ANSWERS.includes(entry.answer)) {
        return { ok: false, reason: `"${entry.answer}" is not an answer. Use ${ANSWERS.join(", ")} or ${CLEAR}.`, field: "answer" };
      }
      if (entry.note !== undefined && String(entry.note).length > MAX_NOTE) {
        return { ok: false, reason: `A note can have at most ${MAX_NOTE} characters.`, field: "note" };
      }
    }
    return { ok: true };
  }

  /**
   * Record answers and notes. Checks every entry first and changes nothing if one fails.
   * @param {object[]} entries Each with id, and answer and/or note.
   * @return {object} The new state, or {ok: false, reason, field}.
   */
  setAnswers(entries) {
    const check = this.checkAnswers(entries);
    if (!check.ok) {
      return check;
    }
    for (const entry of entries) {
      if (entry.answer === CLEAR) {
        this.answers.delete(entry.id);
      } else if (entry.answer !== undefined) {
        this.answers.set(entry.id, entry.answer);
      }
      if (entry.note !== undefined) {
        const note = String(entry.note).trim();
        if (note) {
          this.notes.set(entry.id, note);
        } else {
          this.notes.delete(entry.id);
        }
      }
    }
    this.version += 1;
    document.getElementById("review-status").textContent = "";
    this.render();
    return { ok: true, ...this.getState() };
  }

  /**
   * Check a reset without changing anything. The confirmation dialog calls it first.
   * @param {object} args Holds expectedVersion.
   * @return {object} {ok: true, answers, notes} or {ok: false, reason}.
   */
  checkReset(args) {
    if (args.expectedVersion !== this.version) {
      return { ok: false, reason: "The review changed since it was read. Read it again.", field: "expectedVersion" };
    }
    if (this.answers.size === 0 && this.notes.size === 0) {
      return { ok: false, reason: "There is nothing to clear: no answers or notes yet.", field: "expectedVersion" };
    }
    return { ok: true, answers: this.answers.size, notes: this.notes.size };
  }

  /**
   * Clear every answer and note. The assistant asks the visitor to confirm first.
   * @param {object} args Holds expectedVersion.
   * @return {object} A receipt, or {ok: false, reason}.
   */
  resetReview(args) {
    const check = this.checkReset(args);
    if (!check.ok) {
      return check;
    }
    this.answers.clear();
    this.notes.clear();
    this.version += 1;
    document.getElementById("review-status").textContent = "";
    this.render();
    return { ok: true, cleared: { answers: check.answers, notes: check.notes }, version: this.version };
  }

  /** Redraw every value on the page from the state. */
  render() {
    const state = this.getState();
    for (const section of state.sections) {
      this.sectionLabels.get(section.id).textContent =
        `${section.coveragePercent}% in place · ${section.counts.unanswered} not answered`;
      const row = this.overview.get(section.id);
      row.fill.style.width = `${section.coveragePercent}%`;
      row.pct.textContent = `${section.coveragePercent}%`;
      for (const question of section.questions) {
        const controls = this.controls.get(question.id);
        controls.select.value = question.answer === "unanswered" ? CLEAR : question.answer;
        controls.note.value = question.note;
      }
    }
    document.getElementById("summary-text").textContent =
      `${state.overallCoveragePercent}% of the checklist is in place by your own account. ` +
      `You have answered ${state.answeredCount} of ${state.questionCount} questions.`;
    const list = document.getElementById("gap-list");
    const items = state.openPoints.slice(0, 6).map((point) => {
      const item = document.createElement("li");
      item.textContent = `${point.question} (${point.answer})`;
      return item;
    });
    list.replaceChildren(...items);
  }
}

App.page = new App();
