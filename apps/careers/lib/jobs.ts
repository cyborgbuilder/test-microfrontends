export type Job = {
  id: string;
  title: string;
  location: string;
  type: string;
  summary: string;
};

export const jobs: Job[] = [
  {
    id: "frontend-engineer",
    title: "Frontend Engineer",
    location: "Colombo · Hybrid",
    type: "Full time",
    summary: "Build fast and accessible product experiences with a distributed team."
  },
  {
    id: "product-designer",
    title: "Product Designer",
    location: "Remote · APAC",
    type: "Full time",
    summary: "Turn complex workflows into clear, inclusive interfaces and systems."
  },
  {
    id: "content-strategist",
    title: "Content Strategist",
    location: "Colombo · On site",
    type: "Contract",
    summary: "Create useful corporate content with a strong editorial point of view."
  }
];

export function findJob(id: string): Job | undefined {
  return jobs.find((job) => job.id === id);
}
