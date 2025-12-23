import { useState, useEffect } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Plus,
  Trash2,
  GripVertical,
  Type,
  Image as ImageIcon,
  Video,
  Quote,
  List,
  Code,
  Heading1,
  Heading2,
  Heading3,
} from "lucide-react";
import { toast } from "sonner";
import ImageUploader from "./ImageUploader";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface Block {
  id?: number;
  type: string;
  content: string;
  metadata?: string;
  order: number;
}

interface BlockEditorProps {
  formationId: number;
}

const BLOCK_TYPES = [
  { value: "paragraph", label: "Paragraphe", icon: Type },
  { value: "heading1", label: "Titre H1", icon: Heading1 },
  { value: "heading2", label: "Titre H2", icon: Heading2 },
  { value: "heading3", label: "Titre H3", icon: Heading3 },
  { value: "image", label: "Image", icon: ImageIcon },
  { value: "video", label: "Vidéo", icon: Video },
  { value: "quote", label: "Citation", icon: Quote },
  { value: "list", label: "Liste", icon: List },
  { value: "code", label: "Code", icon: Code },
];

export default function BlockEditor({ formationId }: BlockEditorProps) {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [editingBlockId, setEditingBlockId] = useState<number | null>(null);

  const utils = trpc.useUtils();
  const { data: serverBlocks = [], isLoading } = trpc.contentBlocks.getByFormation.useQuery(
    { formationId },
    { enabled: !!formationId }
  );

  const createMutation = trpc.contentBlocks.create.useMutation({
    onSuccess: () => {
      toast.success("Bloc ajouté");
      utils.contentBlocks.getByFormation.invalidate({ formationId });
    },
  });

  const updateMutation = trpc.contentBlocks.update.useMutation({
    onSuccess: () => {
      toast.success("Bloc mis à jour");
      utils.contentBlocks.getByFormation.invalidate({ formationId });
      setEditingBlockId(null);
    },
  });

  const deleteMutation = trpc.contentBlocks.delete.useMutation({
    onSuccess: () => {
      toast.success("Bloc supprimé");
      utils.contentBlocks.getByFormation.invalidate({ formationId });
    },
  });

  const reorderMutation = trpc.contentBlocks.reorder.useMutation({
    onSuccess: () => {
      toast.success("Ordre mis à jour");
      utils.contentBlocks.getByFormation.invalidate({ formationId });
    },
  });

  useEffect(() => {
    if (serverBlocks) {
      setBlocks(serverBlocks.map((b: any) => ({ ...b })));
    }
  }, [serverBlocks]);

  const addBlock = (type: string) => {
    const newBlock: Block = {
      type,
      content: "",
      order: blocks.length,
    };

    createMutation.mutate({
      formationId,
      type: newBlock.type,
      content: newBlock.content,
      order: newBlock.order,
    });
  };

  const updateBlock = (id: number, content: string) => {
    updateMutation.mutate({ id, content });
  };

  const deleteBlock = (id: number) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce bloc ?")) {
      deleteMutation.mutate({ id });
    }
  };

  const moveBlock = (index: number, direction: "up" | "down") => {
    const newBlocks = [...blocks];
    const targetIndex = direction === "up" ? index - 1 : index + 1;

    if (targetIndex < 0 || targetIndex >= newBlocks.length) return;

    [newBlocks[index], newBlocks[targetIndex]] = [newBlocks[targetIndex], newBlocks[index]];

    const reorderedBlocks = newBlocks.map((block, idx) => ({
      id: block.id!,
      order: idx,
    }));

    setBlocks(newBlocks);
    reorderMutation.mutate({ blocks: reorderedBlocks });
  };

  const getBlockIcon = (type: string) => {
    const blockType = BLOCK_TYPES.find((bt) => bt.value === type);
    return blockType ? blockType.icon : Type;
  };

  const renderBlockEditor = (block: Block, index: number) => {
    const isEditing = editingBlockId === block.id;
    const Icon = getBlockIcon(block.type);

    return (
      <Card key={block.id || `temp-${index}`} className="mb-4">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GripVertical className="h-4 w-4 text-muted-foreground cursor-move" />
              <Icon className="h-4 w-4" />
              <CardTitle className="text-sm font-medium">
                {BLOCK_TYPES.find((bt) => bt.value === block.type)?.label || block.type}
              </CardTitle>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => moveBlock(index, "up")}
                disabled={index === 0}
              >
                ↑
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => moveBlock(index, "down")}
                disabled={index === blocks.length - 1}
              >
                ↓
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => deleteBlock(block.id!)}
              >
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {block.type === "image" ? (
            <ImageUploader
              value={block.content}
              onChange={(url) => {
                const updatedBlocks = [...blocks];
                updatedBlocks[index].content = url;
                setBlocks(updatedBlocks);
              }}
              label="Image du bloc"
              description="Cliquez ou glissez-déposez une image"
            />
          ) : block.type === "video" ? (
            <div className="space-y-2">
              <Label>URL de la vidéo (YouTube, Vimeo, etc.)</Label>
              <Input
                value={block.content}
                onChange={(e) => {
                  const updatedBlocks = [...blocks];
                  updatedBlocks[index].content = e.target.value;
                  setBlocks(updatedBlocks);
                }}
                placeholder="https://www.youtube.com/watch?v=..."
              />
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Contenu (Markdown supporté)</Label>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setEditingBlockId(isEditing ? null : block.id!)}
                >
                  {isEditing ? "Aperçu" : "Éditer"}
                </Button>
              </div>
              {isEditing ? (
                <Textarea
                  value={block.content}
                  onChange={(e) => {
                    const updatedBlocks = [...blocks];
                    updatedBlocks[index].content = e.target.value;
                    setBlocks(updatedBlocks);
                  }}
                  rows={block.type.startsWith("heading") ? 2 : 6}
                  placeholder={`Saisissez votre ${
                    BLOCK_TYPES.find((bt) => bt.value === block.type)?.label.toLowerCase() || "contenu"
                  }...`}
                />
              ) : (
                <div className="prose prose-sm max-w-none p-4 border rounded-md bg-muted/30">
                  {block.content ? (
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {block.content}
                    </ReactMarkdown>
                  ) : (
                    <p className="text-muted-foreground italic">Aucun contenu</p>
                  )}
                </div>
              )}
            </div>
          )}
          {block.id && (
            <Button
              className="mt-4"
              onClick={() => updateBlock(block.id!, block.content)}
              disabled={updateMutation.isPending}
            >
              {updateMutation.isPending ? "Enregistrement..." : "Enregistrer"}
            </Button>
          )}
        </CardContent>
      </Card>
    );
  };

  if (isLoading) {
    return (
      <div className="text-center py-10">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-muted-foreground">Chargement des blocs...</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Contenu dynamique</h3>
        <Select onValueChange={addBlock}>
          <SelectTrigger className="w-[200px]">
            <Plus className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Ajouter un bloc" />
          </SelectTrigger>
          <SelectContent>
            {BLOCK_TYPES.map((blockType) => {
              const Icon = blockType.icon;
              return (
                <SelectItem key={blockType.value} value={blockType.value}>
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4" />
                    {blockType.label}
                  </div>
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>
      </div>

      {blocks.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center">
            <p className="text-muted-foreground">
              Aucun bloc de contenu. Ajoutez-en un pour commencer.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div>{blocks.map((block, index) => renderBlockEditor(block, index))}</div>
      )}
    </div>
  );
}
