import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, FileEdit, GraduationCap } from "lucide-react";
import { useLocation } from "wouter";

export default function ContentManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [, setLocation] = useLocation();

  const { data: formations = [], isLoading } = trpc.admin.formations.getAll.useQuery();

  const filteredFormations = formations.filter((formation: any) =>
    formation.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    formation.degree.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="container py-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Gestion de Contenu</h1>
          <p className="text-muted-foreground mt-2">
            Gérez le contenu dynamique des formations avec l'éditeur par blocs
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5" />
            Formations disponibles
          </CardTitle>
          <CardDescription>
            Cliquez sur "Gérer le contenu" pour éditer le contenu dynamique d'une formation
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Rechercher une formation..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {isLoading ? (
            <div className="text-center py-10">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Chargement des formations...</p>
            </div>
          ) : filteredFormations.length === 0 ? (
            <div className="text-center py-10">
              <GraduationCap className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                {searchQuery ? "Aucune formation trouvée" : "Aucune formation disponible"}
              </p>
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Titre</TableHead>
                    <TableHead>Diplôme</TableHead>
                    <TableHead>Durée</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredFormations.map((formation: any) => (
                    <TableRow key={formation.id}>
                      <TableCell className="font-medium">{formation.title}</TableCell>
                      <TableCell>{formation.degree}</TableCell>
                      <TableCell>{formation.duration}</TableCell>
                      <TableCell>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            formation.published === "published"
                              ? "bg-green-100 text-green-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {formation.published === "published" ? "Publié" : "Brouillon"}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="default"
                          size="sm"
                          onClick={() => setLocation(`/admin/formations/${formation.id}/content`)}
                        >
                          <FileEdit className="h-4 w-4 mr-2" />
                          Gérer le contenu
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
