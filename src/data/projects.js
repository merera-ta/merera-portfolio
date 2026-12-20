// Project data for the Projects section.
// Entries are cleared until the projects are deployed live.
// Add objects back here with:
//   { id, title, description, tech, github, demo, featured, visual }
export const projects = []

// Unique technology tags, derived from the project list, used to drive the
// filter buttons in the Projects section.
export const projectTechFilters = Array.from(
  new Set(projects.flatMap((project) => project.tech))
).sort()
