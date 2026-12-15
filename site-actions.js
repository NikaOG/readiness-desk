// Registers this website's operations with the agent runtime. agent-manifest.json loads
// it through "actions.module". Each action wraps a method of the page object, so the
// assistant and the page's own controls follow the same rules.
import { App } from "./script.js";

class SiteActions {
  /**
   * Register every site action with the runtime.
   * @param {object} actions The runtime registry facade.
   */
  static registerActions(actions) {
    actions.register(SiteActions.readStateAction());
    actions.register(SiteActions.sectionGuideAction());
    actions.register(SiteActions.setAnswersAction());
    actions.register(SiteActions.resetAction());
  }

  /** @return {object} The read of the whole review. */
  static readStateAction() {
    return {
      name: "get_review_state",
      description: "Read the checklist: its 5 sections and 26 questions, the founder's answers and notes so far (answer is yes, partly, no, unsure or unanswered), counts and coverage per section, the open points, the review's version, and what this tool does not do. Call it before talking about the review, and again in each turn that needs it: the visitor can also use the page. It does not hold the explanations: for why a question matters and what to have ready, call website_get_section_guide.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getState(),
    };
  }

  /** @return {object} The read of one section's guide. */
  static sectionGuideAction() {
    return {
      name: "get_section_guide",
      description: "Read one section of the checklist with, for each question, why investors ask it and what the founder should have ready, plus the founder's current answer. Call it when the founder asks why a question matters, what to prepare, or wants to go through a section. Changes nothing.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["sectionId"],
        properties: {
          sectionId: { type: "string", enum: App.sectionIds(), description: "Section id: problem, market, model, traction or documents." },
        },
      },
      execute: (args) => App.page.getSectionGuide(args.sectionId),
    };
  }

  /** @return {object} The write that records answers. */
  static setAnswersAction() {
    return {
      name: "set_answers",
      description: "Record the founder's answers and notes on the page's checklist. Call it only when the founder states or confirms an answer, never to guess one. Each entry has a question id from website_get_review_state and an answer (yes, partly, no, unsure, or clear to remove it) and/or a short note about where the evidence lives. Several entries can be sent together. Returns the new state, or ok false with a reason. The founder can undo it on the page.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["entries"],
        properties: {
          entries: {
            type: "array",
            minItems: 1,
            maxItems: 30,
            description: "The answers to record.",
            items: {
              type: "object",
              additionalProperties: false,
              required: ["id"],
              properties: {
                id: { type: "string", enum: App.questionIds(), description: "Question id from website_get_review_state." },
                answer: { type: "string", enum: ["yes", "partly", "no", "unsure", "clear"], description: "The founder's own answer. clear removes it." },
                note: { type: "string", maxLength: 200, description: "Where the evidence lives, in the founder's words. Empty removes the note." },
              },
            },
          },
        },
      },
      execute: (args) => App.page.setAnswers(args.entries),
    };
  }

  /** @return {object} The irreversible reset. */
  static resetAction() {
    return {
      name: "reset_review",
      description: "Clear every answer and note on the page. Call it only when the founder clearly asks to start over. In the turn you call it, first call website_get_review_state and wait for its result: this needs its current version, and results from earlier turns are not kept. The browser asks the founder to confirm. The site refuses a stale version or an empty review.",
      effect: "irreversible",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["expectedVersion"],
        properties: {
          expectedVersion: { type: "integer", minimum: 0, description: "The latest version, from website_get_review_state in this turn, or from the last answer change made after that read." },
        },
      },
      execute: (args) => App.page.resetReview(args),
    };
  }
}

export const registerActions = SiteActions.registerActions;
