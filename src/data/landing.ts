export const steps = [
  {
    title: "Post",
    text: "Describe the project and split it into milestones. Each one has its own deliverable and amount.",
  },
  {
    title: "Match",
    text: "See three freelancers picked for the project, with the reasons for each. You choose one.",
  },
  {
    title: "Fund",
    text: "Fund the first milestone once the freelancer accepts. Work starts after the money is locked.",
  },
  {
    title: "Deliver",
    text: "The freelancer submits the work. You approve it, request changes or open a dispute.",
  },
  {
    title: "Release",
    text: "Approval releases the payment for that milestone. Then the next one can begin.",
  },
];

export const sides = [
  {
    title: "Client",
    benefits: [
      "Pay for one milestone at a time, not the whole project upfront.",
      "Compare three matched freelancers instead of a long list of bids.",
      "Review the work before its payment moves.",
    ],
  },
  {
    title: "Freelancer",
    benefits: [
      "See that a milestone is funded before you start it.",
      "Work to a deliverable and amount agreed in advance.",
      "Ask for a review if you and the client disagree.",
    ],
  },
];

export const categories = [
  { title: "Websites", status: "Open in pilot", open: true },
  { title: "Design", status: "Coming soon", open: false },
  { title: "Content", status: "Coming soon", open: false },
];

export const faqs = [
  {
    question: "When is a payment released?",
    answer:
      "When the client approves the submitted work for that milestone. Other milestones are not affected. In this prototype, every payment is simulated.",
  },
  {
    question: "What if the work needs changes?",
    answer:
      "The client requests changes and says what is missing. The milestone stays funded while the freelancer revises and submits again.",
  },
  {
    question: "What happens in a dispute?",
    answer:
      "The milestone pauses and its money stays locked. An admin reviews the agreed deliverable and the submitted work, then decides on a release or a refund.",
  },
  {
    question: "Can a project be cancelled?",
    answer:
      "A milestone can be cancelled before it is funded. After funding, a disagreement goes through dispute review.",
  },
];

export const reasons = [
  {
    letter: "M",
    title: "Milestone funding",
    text: "Split the budget into parts and fund them one by one.",
  },
  {
    letter: "3",
    title: "Pick from three freelancers",
    text: "Three matches, each with a reason. The choice is yours.",
  },
  {
    letter: "S",
    title: "Clear statuses",
    text: "Both sides see the same status for the same milestone.",
  },
  {
    letter: "D",
    title: "Dispute review",
    text: "If you disagree, the milestone pauses while an admin reviews it.",
  },
];
