// The rubric: questions written by us, kept in the site. Nothing here is generated at
// run time. Every figure an agent reports comes from the founder's own answers.

export const ANSWERS = ["yes", "partly", "no", "unsure"];

export const ANSWER_LABELS = {
  yes: "Yes, and I can show it",
  partly: "Partly",
  no: "Not yet",
  unsure: "Not sure",
};

export const SECTIONS = [
  {
    id: "problem",
    title: "Problem",
    brief: "Investors first ask whether a real person has a real problem worth solving.",
    questions: [
      {
        id: "problem-who",
        text: "Can you say in one sentence who has the problem?",
        why: "A named group is easier to find, test and sell to than \"everyone\".",
        ready: "One sentence naming the people, in words they would use themselves.",
      },
      {
        id: "problem-cost",
        text: "Can you say what they do about it today and what that costs them in time, money or risk?",
        why: "The cost of the current workaround is the reason to pay for something better.",
        ready: "A short description of the current workaround with the cost as the customer states it, not as you estimate it.",
      },
      {
        id: "problem-evidence",
        text: "Do you have first-hand evidence that the problem is real, such as interviews, messages or observed behavior?",
        why: "Investors discount opinions. They give weight to what you can show.",
        ready: "A dated list of conversations or observations, with notes you can share. Keep names private if needed.",
      },
      {
        id: "problem-timing",
        text: "Can you explain why this matters now rather than someday?",
        why: "A problem that has always existed needs a reason it can be solved, or must be solved, today.",
        ready: "One or two sentences about what changed, with a source for each claim.",
      },
      {
        id: "problem-alternatives",
        text: "Do you know what people use instead, and why it falls short?",
        why: "\"No competitors\" usually means the search was not done. Substitutes count.",
        ready: "A table of the alternatives people use, including spreadsheets and doing nothing, with the gap each leaves.",
      },
    ],
  },
  {
    id: "market",
    title: "Market",
    brief: "Investors check how many customers exist, how you reached the number, and who else serves them.",
    questions: [
      {
        id: "market-segment",
        text: "Is your first customer segment narrow enough that you could list where to find them?",
        why: "A first segment you can reach shows a believable first step.",
        ready: "A definition of the first segment and three places or ways you would reach it.",
      },
      {
        id: "market-method",
        text: "If you quote a market size, is it built from a stated method, such as number of customers times price, rather than a share of a very large number?",
        why: "A bottom-up method can be checked. A top-down slice of a huge figure is the most common objection.",
        ready: "The formula, each input, and the source of each input.",
      },
      {
        id: "market-sources",
        text: "Can you point to a source for every figure you quote about the market?",
        why: "An unsourced figure weakens the figures around it.",
        ready: "A list of figures with link or document, date and who published it.",
      },
      {
        id: "market-competitors",
        text: "Have you listed direct and indirect competitors and where you differ?",
        why: "Investors will search for competitors themselves. Better that your list is the more complete one.",
        ready: "A comparison of a handful of competitors, on the points your customers care about.",
      },
      {
        id: "market-edge",
        text: "Can you say what you do that is hard for others to copy, or why you are the right team to do it?",
        why: "It answers \"why you, and why will it last\".",
        ready: "A short, honest statement of your edge. If it is only speed, say so.",
      },
    ],
  },
  {
    id: "model",
    title: "Business model",
    brief: "Investors want to see how the money works, and which assumptions it rests on.",
    questions: [
      {
        id: "model-payer",
        text: "Do you know who pays, and who uses it if that is a different person?",
        why: "The buyer and the user often differ, and each needs its own reason to say yes.",
        ready: "A line naming the payer, the user, and what each gets.",
      },
      {
        id: "model-pricing",
        text: "Do you have a pricing approach, with the reasoning behind it?",
        why: "A price with a reason is easier to defend than a number picked late.",
        ready: "The price or pricing rule, and the evidence behind it, such as what customers pay now or said they would pay.",
      },
      {
        id: "model-costs",
        text: "Do you know the main costs of serving one customer?",
        why: "It shows whether each additional customer adds to the business or to the workload.",
        ready: "A list of the costs per customer, marked as measured or estimated.",
      },
      {
        id: "model-channel",
        text: "Do you have a defined way to reach your first customers?",
        why: "Having a product is not the same as having a way to sell it.",
        ready: "The channel, what you did through it, and what came back.",
      },
      {
        id: "model-assumptions",
        text: "Are your key assumptions written down, each with a way to test it?",
        why: "Investors forgive an unknown that is named and has a test. They do not forgive one that is hidden.",
        ready: "A list of assumptions, each with a test, a date and a result when you have one.",
      },
    ],
  },
  {
    id: "traction",
    title: "Traction",
    brief: "Investors look for signs that people want this, and for how honestly you report them.",
    questions: [
      {
        id: "traction-signal",
        text: "Do you have at least one real signal that people want it, such as usage, a waiting list, pilots, payments or written commitments?",
        why: "A signal turns the story into evidence. The size matters less than that it is real.",
        ready: "The signal, what it counts, the dates, and where the underlying records are kept.",
      },
      {
        id: "traction-measure",
        text: "Is each signal measured the same way over time, with dates?",
        why: "A figure that changes definition cannot be compared and looks like spin.",
        ready: "A table of dated values with the definition written once.",
      },
      {
        id: "traction-honest",
        text: "Can you separate what has happened from what you forecast or hope?",
        why: "Mixing the two is the fastest way to lose trust.",
        ready: "Two clearly labeled lists: done and projected.",
      },
      {
        id: "traction-learning",
        text: "Can you say what you learned from your last few experiments, including those that failed?",
        why: "A record of learning is a stronger sign than a record of wins.",
        ready: "Three short entries: what you tried, what happened, what you changed.",
      },
      {
        id: "traction-next",
        text: "Do you have a next milestone with a date and a measure?",
        why: "It tells investors what the money or time would turn into.",
        ready: "One milestone, its date, how you will measure it and what you need to reach it.",
      },
    ],
  },
  {
    id: "documents",
    title: "Documents",
    brief: "Investors ask for the same pieces again and again. Having them ready saves weeks.",
    questions: [
      {
        id: "docs-summary",
        text: "Do you have a one-page summary that can be read in two minutes?",
        why: "It is the document most often forwarded.",
        ready: "One page: problem, solution, customer, model, traction, ask.",
      },
      {
        id: "docs-deck",
        text: "Do you have a short deck that follows the same story as the summary?",
        why: "It is the first thing most investors open.",
        ready: "A deck of about ten slides, as a file and as a link.",
      },
      {
        id: "docs-numbers",
        text: "Do you have a simple table of your financial assumptions, with numbers that agree across all documents?",
        why: "Numbers that differ between the deck and the table are noticed at once.",
        ready: "One table of assumptions, each marked measured or estimated, and used by every document.",
      },
      {
        id: "docs-team",
        text: "Do you have a short description of who is on the team and who does what?",
        why: "Investors back people. They need to know who is responsible for what.",
        ready: "A list of roles, hours committed and relevant past work, as the people themselves would state it.",
      },
      {
        id: "docs-ownership",
        text: "Is the basic ownership paperwork in order, such as who owns the company, the code or other work, and agreements between founders?",
        why: "Gaps here slow or stop a deal late in the process. Ask a lawyer about your own case.",
        ready: "The documents in one folder, with a note of anything missing.",
      },
      {
        id: "docs-room",
        text: "Are your documents kept in one shared place, with clear names and dates?",
        why: "A tidy folder shows how you will run the company.",
        ready: "A folder with numbered sections and a list of what each file is.",
      },
    ],
  },
];

export const LIMITS = [
  "It does not value a company, rate it as an investment, or predict whether anyone will invest.",
  "It does not give personal financial, legal or tax advice, and it does not choose investors.",
  "It does not check your claims. It works from your own answers.",
  "It does not invent figures. Any number it shows is one you entered, or a count of your answers.",
  "It does not store or send your answers anywhere except to the AI model you choose, when you use the assistant.",
];
