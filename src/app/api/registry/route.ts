import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";

export async function GET() {
  const registryPath = path.join(process.cwd(), "public/r/registry.json");
  if (!fs.existsSync(registryPath)) {
    return NextResponse.json({ name: "lab", components: [] });
  }
  const data = JSON.parse(fs.readFileSync(registryPath, "utf-8"));
  return NextResponse.json(data);
}
