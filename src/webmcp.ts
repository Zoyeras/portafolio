import { portfolioProjects } from "./data/portfolioProjects";

type JsonSchema = {
  type: "object";
  properties: Record<string, never>;
  additionalProperties: false;
};

type ToolDefinition = {
  name: string;
  title: string;
  description: string;
  inputSchema: JsonSchema;
  annotations: { readOnlyHint: true };
  execute: () => unknown;
};

type ModelContext = {
  registerTool: (tool: ToolDefinition, options?: { signal?: AbortSignal }) => unknown;
};

const emptyInput: JsonSchema = {
  type: "object",
  properties: {},
  additionalProperties: false,
};

const getModelContext = (): ModelContext | undefined => {
  const fromNavigator = (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
  if (fromNavigator) return fromNavigator;
  return (document as Document & { modelContext?: ModelContext }).modelContext;
};

const tools: ToolDefinition[] = [
  {
    name: "list_projects",
    title: "List portfolio projects",
    description:
      "Returns the portfolio projects of Samuel Loaiza (Zoyeras Dev) with bilingual (es/en) titles and descriptions, technologies, and public demo or repository links. Use when the visitor asks about projects, past work, or what has been built.",
    inputSchema: emptyInput,
    annotations: { readOnlyHint: true },
    execute: () =>
      portfolioProjects.map((project) => ({
        title: project.title,
        description: project.description,
        technologies: project.technologies,
        demoUrl: project.demoUrl ?? null,
        frontendRepoUrl: project.frontendRepoUrl ?? null,
        backendRepoUrl: project.backendRepoUrl ?? null,
        noPublicDemoNote: project.noPublicDemoNote ?? null,
      })),
  },
  {
    name: "get_contact",
    title: "Get contact information",
    description:
      "Returns how to contact Samuel Loaiza (Zoyeras Dev): email, LinkedIn, GitHub, the online CV, and the portfolio URL. Use when the visitor wants to hire, collaborate, or get in touch.",
    inputSchema: emptyInput,
    annotations: { readOnlyHint: true },
    execute: () => ({
      name: "Samuel Loaiza (Zoyeras Dev)",
      location: "Bogotá, Colombia",
      email: "zoyeras.dev@gmail.com",
      linkedin: "https://www.linkedin.com/in/samueldavidloaiza/",
      github: "https://github.com/Zoyeras",
      cv: "https://cv-kappa-rust.vercel.app/",
      portfolio: "https://portafolio-xi-three-59.vercel.app/",
    }),
  },
];

export const registerWebMcpTools = (): void => {
  const modelContext = getModelContext();
  if (!modelContext) return;

  const controller = new AbortController();
  tools.forEach((tool) => {
    Promise.resolve(modelContext.registerTool(tool, { signal: controller.signal })).catch(
      () => undefined,
    );
  });
};
