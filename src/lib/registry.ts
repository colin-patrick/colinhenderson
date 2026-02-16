import fs from "fs";
import path from "path";

export interface RegistryItem {
  name: string;
  type: string;
  title?: string;
  description?: string;
  registryDependencies?: string[];
  files: { path: string; content?: string; type: string }[];
}

interface RegistryFile {
  name: string;
  homepage: string;
  items: RegistryItem[];
}

const registryPath = path.join(process.cwd(), "registry.json");

export function getRegistryItems(): RegistryItem[] {
  if (!fs.existsSync(registryPath)) return [];
  const raw = fs.readFileSync(registryPath, "utf-8");
  const registry: RegistryFile = JSON.parse(raw);
  return registry.items;
}

export function getRegistrySource(item: RegistryItem): string {
  const file = item.files[0];
  if (!file) return "";
  const filePath = path.join(process.cwd(), file.path);
  if (!fs.existsSync(filePath)) return "";
  return fs.readFileSync(filePath, "utf-8");
}
