export const CONTACT_PROJECTS = [
  { id: "handwerk", label: "Handwerk-Konzept" },
  { id: "garage", label: "Garagen-Konzept" },
  { id: "gartenbau", label: "Gartenbau-Konzept" },
] as const;

export function getContactProject(id?: string) {
  return CONTACT_PROJECTS.find((project) => project.id === id) ?? null;
}

export function getProjectContactHref(id: string) {
  return `/kontakt?referenz=${encodeURIComponent(id)}#anfrage`;
}
