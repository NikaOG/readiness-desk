// The one read this site shares with other agent sites: the public checklist, with its
// explanations. It holds no answers: a caller's visitor has none here, and the frame has no page.
import { SECTIONS } from "../rubric.js";

class BridgeActions {
  /** Anyone may read it: it returns only what the public page shows. */
  static EVERY_SITE = ["*"];

  /**
   * Register the shared read.
   * @param {object} actions The runtime registry facade.
   */
  static registerActions(actions) {
    actions.register({
      name: "get_section_guide",
      description: "Read one section of the investor-readiness checklist: for each question, why investors ask it and what a founder should have ready. Changes nothing and holds no one's answers.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["sectionId"],
        properties: {
          sectionId: { type: "string", enum: SECTIONS.map((section) => section.id), description: "Section id: problem, market, model, traction or documents." },
        },
      },
      execute: BridgeActions.guide,
    });
  }

  /**
   * Return one section's public guide.
   * @param {object} args Holds sectionId.
   * @return {object} The guide.
   */
  static guide(args) {
    const section = SECTIONS.find((candidate) => candidate.id === args.sectionId);
    return {
      ok: true,
      id: section.id,
      title: section.title,
      brief: section.brief,
      questions: section.questions.map((question) => ({ id: question.id, text: question.text, why: question.why, ready: question.ready })),
    };
  }
}

export const registerActions = BridgeActions.registerActions;
