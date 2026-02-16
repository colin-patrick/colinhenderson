import { compileMDX } from "next-mdx-remote/rsc";
import { codeToHtml } from "shiki";

async function MdxCode({ children, className }: { children: string; className?: string }) {
  const lang = className?.replace("language-", "") ?? "text";
  const html = await codeToHtml(children.trim(), {
    lang,
    themes: { light: "github-light", dark: "github-dark" },
  });
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

function MdxPre({ children }: { children: React.ReactElement<{ children: string; className?: string }> }) {
  if (children?.props) {
    return <MdxCode {...children.props} />;
  }
  return <pre>{children}</pre>;
}

const components = {
  pre: MdxPre,
};

export async function MdxRenderer({ source }: { source: string }) {
  const { content } = await compileMDX({
    source,
    options: { parseFrontmatter: false },
    components,
  });

  return <div className="prose">{content}</div>;
}
