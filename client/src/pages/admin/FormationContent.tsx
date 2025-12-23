import { useParams, useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import BlockEditor from "@/components/admin/BlockEditor";

export default function FormationContent() {
  const params = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const formationId = parseInt(params.id);

  const { data: formation, isLoading } = trpc.admin.formations.getAll.useQuery();
  const currentFormation = formation?.find((f: any) => f.id === formationId);

  if (isLoading) {
    return (
      <div className="container py-10">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!currentFormation) {
    return (
      <div className="container py-10">
        <Card>
          <CardContent className="py-10 text-center">
            <p className="text-muted-foreground">Formation non trouvée</p>
            <Button className="mt-4" onClick={() => setLocation("/admin/formations")}>
              Retour à la liste
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container py-6 space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={() => setLocation("/admin/formations")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Retour
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{currentFormation.title}</CardTitle>
          <CardDescription>
            Gestion du contenu dynamique de la formation
          </CardDescription>
        </CardHeader>
        <CardContent>
          <BlockEditor formationId={formationId} />
        </CardContent>
      </Card>
    </div>
  );
}
