import type { ProjectStatus } from "./types";

/**
 * Display labels for project statuses. Defined as a `Record` over the union so
 * the compiler flags any status that's missing a label.
 */
export const projectStatusLabels: Record<ProjectStatus, string> = {
  active: "Active",
  "in-progress": "In progress",
  archived: "Archived",
  concept: "Concept",
};
