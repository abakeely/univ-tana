import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface Block {
  id: number;
  type: string;
  content: string | null;
  metadata?: string | null;
  order: number;
}

interface BlockRendererProps {
  blocks: Block[];
}

export default function BlockRenderer({ blocks }: BlockRendererProps) {
  const renderBlock = (block: Block) => {
    if (!block.content) return null;
    switch (block.type) {
      case "paragraph":
        return (
          <div key={block.id} className="prose prose-lg max-w-none mb-6">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{block.content}</ReactMarkdown>
          </div>
        );

      case "heading1":
        return (
          <h1 key={block.id} className="text-4xl font-bold mb-6 mt-8">
            {block.content}
          </h1>
        );

      case "heading2":
        return (
          <h2 key={block.id} className="text-3xl font-semibold mb-5 mt-7">
            {block.content}
          </h2>
        );

      case "heading3":
        return (
          <h3 key={block.id} className="text-2xl font-semibold mb-4 mt-6">
            {block.content}
          </h3>
        );

      case "image":
        return (
          <div key={block.id} className="my-8">
            <img
              src={block.content}
              alt="Contenu"
              className="w-full rounded-lg shadow-lg"
            />
          </div>
        );

      case "video":
        return (
          <div key={block.id} className="my-8 aspect-video">
            {block.content && (block.content.includes("youtube.com") || block.content.includes("youtu.be")) ? (
              <iframe
                src={block.content.replace("watch?v=", "embed/")}
                className="w-full h-full rounded-lg shadow-lg"
                allowFullScreen
              />
            ) : block.content ? (
              <video src={block.content} controls className="w-full rounded-lg shadow-lg" />
            ) : null}
          </div>
        );

      case "quote":
        return (
          <blockquote
            key={block.id}
            className="border-l-4 border-primary pl-6 py-4 my-6 italic text-lg text-muted-foreground"
          >
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{block.content}</ReactMarkdown>
          </blockquote>
        );

      case "list":
        return (
          <div key={block.id} className="prose prose-lg max-w-none mb-6">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{block.content}</ReactMarkdown>
          </div>
        );

      case "code":
        return (
          <pre
            key={block.id}
            className="bg-muted p-4 rounded-lg overflow-x-auto my-6 text-sm"
          >
            <code>{block.content}</code>
          </pre>
        );

      default:
        return (
          <div key={block.id} className="prose prose-lg max-w-none mb-6">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{block.content}</ReactMarkdown>
          </div>
        );
    }
  };

  return (
    <div className="space-y-4">
      {blocks.map((block) => renderBlock(block))}
    </div>
  );
}
