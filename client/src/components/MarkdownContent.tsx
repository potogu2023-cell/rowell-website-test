import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/**
 * Shared renderer for the markdown stored on catalogue records. The styling is
 * spelled out per element rather than left to `prose` alone so the block keeps
 * a readable hierarchy inside the product detail card, where typography has no
 * page-level context to inherit.
 */
export function MarkdownContent({ value, className = "" }: { value: string; className?: string }) {
  return (
    <div className={`prose prose-sm max-w-none text-muted-foreground ${className}`.trim()}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ node, ...props }) => <h3 className="mt-5 mb-2 text-lg font-semibold text-foreground" {...props} />,
          h2: ({ node, ...props }) => <h3 className="mt-5 mb-2 text-lg font-semibold text-foreground" {...props} />,
          h3: ({ node, ...props }) => <h4 className="mt-4 mb-2 text-base font-semibold text-foreground" {...props} />,
          h4: ({ node, ...props }) => <h5 className="mt-4 mb-2 text-sm font-semibold text-foreground" {...props} />,
          p: ({ node, ...props }) => <p className="mb-3 text-sm leading-7" {...props} />,
          strong: ({ node, ...props }) => <strong className="font-semibold text-foreground" {...props} />,
          ul: ({ node, ...props }) => <ul className="mb-3 list-disc space-y-1 pl-5 text-sm leading-7" {...props} />,
          ol: ({ node, ...props }) => <ol className="mb-3 list-decimal space-y-1 pl-5 text-sm leading-7" {...props} />,
          li: ({ node, ...props }) => <li className="pl-1" {...props} />,
          a: ({ node, ...props }) => <a className="text-emerald-700 underline underline-offset-2" {...props} />,
          blockquote: ({ node, ...props }) => (
            <blockquote className="my-3 border-l-4 border-emerald-200 pl-4 text-sm italic" {...props} />
          ),
          code: ({ node, ...props }) => (
            <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-slate-800" {...props} />
          ),
          table: ({ node, ...props }) => (
            <div className="my-3 overflow-x-auto">
              <table className="min-w-full border-collapse text-sm" {...props} />
            </div>
          ),
          th: ({ node, ...props }) => (
            <th className="border border-slate-200 bg-slate-50 px-3 py-2 text-left font-semibold text-foreground" {...props} />
          ),
          td: ({ node, ...props }) => <td className="border border-slate-200 px-3 py-2" {...props} />,
        }}
      >
        {value}
      </ReactMarkdown>
    </div>
  );
}
