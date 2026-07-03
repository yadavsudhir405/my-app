"use client";

/**
 * Reasoning ("thinking") message bubble. Collapsible by default so the
 * chain-of-thought doesn't dominate the transcript, but available on
 * demand. Streams in like any other message — `content` grows token by
 * token while `agent.isRunning`.
 *
 * Mirrors the muted, left-aligned treatment of `AssistantBubble` but swaps
 * the bot avatar for a brain glyph and wraps the body in a `<details>` so
 * it reads as secondary, opt-in context.
 */

import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Brain } from "lucide-react";
import { Avatar, AvatarFallback } from "@/app/components/avatar";

export function ReasoningBubble({
  content,
  streaming,
}: {
  content?: string;
  streaming?: boolean;
}) {
  const hasText = typeof content === "string" && content.trim().length > 0;
  // While streaming, show the bubble even before the first token lands so
  // the "Thinking…" affordance appears promptly. Once the stream ends with
  // no text, render nothing.
  if (!hasText && !streaming) return null;

  return (
    <div
      data-testid="headless-message-reasoning"
      data-message-role="reasoning"
      className="flex w-full items-start gap-3"
    >
      <Avatar className="h-8 w-8 shrink-0 border bg-muted text-muted-foreground">
        <AvatarFallback className="bg-muted text-muted-foreground">
          <Brain className="h-4 w-4" color={'orange'} />
        </AvatarFallback>
      </Avatar>

      <div className="flex max-w-[calc(100%-2.75rem)] flex-1 flex-col items-start gap-2">
        <details
          className="group w-full max-w-[90%] rounded-2xl rounded-tl-sm border border-dashed border-border/70 bg-muted/40 px-4 py-2.5 text-sm leading-relaxed"
          // Auto-open while actively thinking so the user can watch the
          // stream; they can still collapse it manually.
          open={streaming && hasText}
        >
          <summary className="flex cursor-pointer list-none items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground hover:text-foreground">
            <span>{streaming ? "Thinking…" : "Reasoning"}</span>
            <span className="text-muted-foreground/70 group-open:hidden">
              show
            </span>
            <span className="hidden text-muted-foreground/70 group-open:inline">
              hide
            </span>
          </summary>

          {hasText && (
            <div className="mt-2 text-foreground/90">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  p: ({ children }) => (
                    <p className="my-1 first:mt-0 last:mb-0">{children}</p>
                  ),
                  ul: ({ children }) => (
                    <ul className="my-1 list-disc pl-5">{children}</ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="my-1 list-decimal pl-5">{children}</ol>
                  ),
                  li: ({ children }) => <li className="my-0.5">{children}</li>,
                  code: ({ children, className }) => {
                    const isBlock = (className ?? "").includes("language-");
                    if (isBlock) {
                      return <code className={className}>{children}</code>;
                    }
                    return (
                      <code className="rounded bg-background px-1 py-0.5 font-mono text-[0.85em]">
                        {children}
                      </code>
                    );
                  },
                  pre: ({ children }) => (
                    <pre className="my-2 overflow-x-auto rounded-md bg-background p-3 font-mono text-xs">
                      {children}
                    </pre>
                  ),
                }}
              >
                {content as string}
              </ReactMarkdown>
            </div>
          )}
        </details>
      </div>
    </div>
  );
}
