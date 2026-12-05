import { lazy, type ComponentType, type LazyExoticComponent } from "react";

type ToolModule = { default: ComponentType };

const modules = import.meta.glob("./*/*.tsx") as Record<string, () => Promise<ToolModule>>;
const components = new Map<string, LazyExoticComponent<ComponentType>>(
  Object.entries(modules).map(([key, loader]) => [key, lazy(loader)]),
);

export function getToolComponent(category: string, slug: string) {
  return components.get(`./${category}/${slug}.tsx`) ?? null;
}
