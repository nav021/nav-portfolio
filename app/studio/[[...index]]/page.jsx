"use client";
import { NextStudio } from "next-sanity/studio";
import config from "../../../sanity.config";  // ← correct relative path

export default function StudioPage() {
  return <NextStudio config={config} />;
}
