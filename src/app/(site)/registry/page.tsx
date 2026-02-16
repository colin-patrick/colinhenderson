import type { Metadata } from "next";
import { getRegistryItems, getRegistrySource } from "@/lib/registry";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { GradientCard } from "../../../../registry/new-york/gradient-card/gradient-card";
import { codeToHtml } from "shiki";

export const metadata: Metadata = {
  title: "Registry",
  description: "Browseable, installable component registry built on shadcn/ui.",
};

const previewComponents: Record<string, React.ReactNode> = {
  "gradient-card": (
    <div className="grid gap-4 sm:grid-cols-3">
      <GradientCard variant="subtle" className="p-6">
        <p className="text-sm font-medium">Subtle</p>
        <p className="text-xs text-muted-foreground mt-1">Low-key gradient</p>
      </GradientCard>
      <GradientCard variant="medium" className="p-6">
        <p className="text-sm font-medium">Medium</p>
        <p className="text-xs text-muted-foreground mt-1">Default intensity</p>
      </GradientCard>
      <GradientCard variant="bold" className="p-6">
        <p className="text-sm font-medium">Bold</p>
        <p className="text-xs text-muted-foreground mt-1">High contrast</p>
      </GradientCard>
    </div>
  ),
};

async function CodeBlock({ code }: { code: string }) {
  const html = await codeToHtml(code, {
    lang: "tsx",
    themes: { light: "github-light", dark: "github-dark" },
  });

  return (
    <div
      className="overflow-auto rounded-md border text-sm [&_pre]:p-4"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export default async function RegistryPage() {
  const items = getRegistryItems();

  const itemsWithSource = items.map((item) => ({
    ...item,
    source: getRegistrySource(item),
  }));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Component Registry</h1>
        <p className="text-muted-foreground mt-1">
          Installable components built on shadcn/ui. Add them to your project with the CLI.
        </p>
      </div>

      <div className="space-y-10">
        {itemsWithSource.map(async (item) => (
          <div key={item.name} className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold">{item.title ?? item.name}</h2>
              {item.description && (
                <p className="text-sm text-muted-foreground">{item.description}</p>
              )}
              {item.registryDependencies && item.registryDependencies.length > 0 && (
                <div className="flex items-center gap-1.5 mt-2">
                  <span className="text-xs text-muted-foreground">Depends on:</span>
                  {item.registryDependencies.map((dep) => (
                    <Badge key={dep} variant="outline" className="text-xs">
                      {dep}
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            <Tabs defaultValue="preview">
              <TabsList>
                <TabsTrigger value="preview">Preview</TabsTrigger>
                <TabsTrigger value="code">Code</TabsTrigger>
                <TabsTrigger value="install">Install</TabsTrigger>
              </TabsList>
              <TabsContent value="preview" className="mt-4">
                <div className="rounded-md border p-6">
                  {previewComponents[item.name] ?? (
                    <p className="text-sm text-muted-foreground">No preview available.</p>
                  )}
                </div>
              </TabsContent>
              <TabsContent value="code" className="mt-4">
                <CodeBlock code={item.source} />
              </TabsContent>
              <TabsContent value="install" className="mt-4">
                <div className="rounded-md border bg-muted/50 p-4">
                  <p className="text-xs text-muted-foreground mb-2">
                    Run this command to install the component:
                  </p>
                  <code className="text-sm font-mono">
                    npx shadcn add {typeof window === "undefined" ? "https://your-site.com" : window.location.origin}/r/{item.name}.json
                  </code>
                </div>
              </TabsContent>
            </Tabs>

            <Separator />
          </div>
        ))}
      </div>
    </div>
  );
}
