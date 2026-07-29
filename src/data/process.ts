export type ProcessStage = {
  index: string;
  title: string;
  description: string;
};

export const processStages: ProcessStage[] = [
  {
    index: "01",
    title: "Discovery",
    description: "We study the site, the client's brief, and the surrounding context before a single line is drawn — climate, orientation, budget, and how the space will really be used.",
  },
  {
    index: "02",
    title: "Concept",
    description: "Massing studies, material directions, and early sketches establish the big idea. This is where the character of the project is set.",
  },
  {
    index: "03",
    title: "Design Development",
    description: "The concept is refined into a coordinated design — plans, sections, elevations, and material selections resolved in detail.",
  },
  {
    index: "04",
    title: "Documentation",
    description: "Buildable construction drawings and specifications, coordinated with structural, mechanical, and civil engineers.",
  },
  {
    index: "05",
    title: "Construction",
    description: "Regular site visits and contractor coordination to protect the design intent as the building comes out of the ground.",
  },
  {
    index: "06",
    title: "Completion",
    description: "Final walkthroughs, punch lists, and handover — followed by a post-occupancy review to see how the building is performing.",
  },
];
