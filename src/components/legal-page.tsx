import { Fragment, type ReactNode } from "react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { parseLegalSource, type LegalPage } from "@/lib/legal-pages";

const LINK_PATTERN = /<a href="([^"]+)">([^<]+)<\/a>/g;

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  const pattern = new RegExp(LINK_PATTERN);
  while ((match = pattern.exec(text))) {
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index));
    nodes.push(
      <a key={`${match[1]}-${match.index}`} href={match[1]} className="font-semibold text-fg underline-offset-4 hover:underline">
        {match[2]}
      </a>,
    );
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}

export function LegalPageView({ page }: { page: LegalPage }) {
  const { title, blocks } = parseLegalSource(page.source);

  return (
    <div className="min-h-screen bg-bg text-fg">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-14">
        <p className="text-sm font-semibold tracking-widest text-primary uppercase">{page.eyebrow}</p>
        <h1 className="mt-3 font-display text-4xl tracking-tight uppercase sm:text-5xl">{title}</h1>
        <div className="mt-6 space-y-4 text-muted">
          {blocks.map((block, index) => {
            if (block.type === "updated") {
              return (
                <p key={index} className="text-sm italic">
                  {block.text}
                </p>
              );
            }
            if (block.type === "h2") {
              return (
                <h2 key={index} className="pt-4 font-display text-2xl tracking-tight text-fg uppercase sm:text-3xl">
                  {block.text}
                </h2>
              );
            }
            if (block.type === "ul") {
              return (
                <ul key={index} className="list-disc space-y-3 pl-5">
                  {block.items.map((item) => (
                    <li key={item}>{renderInline(item)}</li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={index}>
                {renderInline(block.text).map((node, nodeIndex) => (
                  <Fragment key={nodeIndex}>{node}</Fragment>
                ))}
              </p>
            );
          })}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
