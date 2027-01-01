import type { FreelancerProfile, Project } from "@/types";

/** Invented for the prototype. No real people, projects or payments. */
export const demoProject: Project = {
  id: "demo-bakery",
  title: "Website for a neighbourhood bakery",
  milestones: [
    { id: "m1", title: "Page structure and wireframes", amount: 8000, status: "settled" },
    { id: "m2", title: "Homepage design and build", amount: 10000, status: "in_progress" },
    { id: "m3", title: "Order form and launch", amount: 12000, status: "awaiting_funding" },
  ],
};

export const demoFreelancers: FreelancerProfile[] = [
  {
    id: "f1",
    name: "Demo freelancer A",
    role: "Front-end developer",
    matchReasons: ["Builds small business sites", "Available this week"],
  },
  {
    id: "f2",
    name: "Demo freelancer B",
    role: "Designer and developer",
    matchReasons: ["Handles design and build", "Comfortable with your budget"],
  },
  {
    id: "f3",
    name: "Demo freelancer C",
    role: "Full-stack developer",
    matchReasons: ["Has built order forms", "Works in your time zone"],
  },
];
