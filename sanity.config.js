import { defineConfig } from "sanity";
import { deskTool } from "sanity/desk";
import { visionTool } from "@sanity/vision";
import project from "./schemas/project.js"; // 👈 this is what was failing

export default defineConfig({
  name: "default",
  title: "Nav Portfolio",

  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",

  apiVersion: "2024-01-01",
  basePath: "/studio",

  plugins: [deskTool(), visionTool()],

  schema: {
    types: [project],
  },
});
