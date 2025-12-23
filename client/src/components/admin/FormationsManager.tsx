import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Pencil, Trash2, Search, GraduationCap, FileText } from "lucide-react";
import { useLocation } from "wouter";
import { toast } from "sonner";
import ImageUploader from "./ImageUploader";

export default function FormationsManager() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingFormation, setEditingFormation] = useState<any>(null);
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    degree: "",
    duration: "",
    description: "",
    objectives: "",
    careers: "",
    image: "",
    websiteUrl: "",
    responsibleName: "",
    responsibleEmail: "",
    responsiblePhone: "",
    sectors: "",
    establishmentId: "",
    published: "draft" as "draft" | "published",
  });

  const utils = trpc.useUtils();
  const { data: formationsList = [], isLoading } = trpc.admin.formations.getAll.useQuery();
  const { data: establishments = [] } = trpc.admin.establishments.getAll.useQuery();

  const createMutation = trpc.admin.formations.create.useMutation({
    onSuccess: () => {
      toast.success("Formation créée avec succès");
      utils.admin.formations.getAll.invalidate();
      closeDialog();
    },
    onError: (error) => {
      toast.error(`Erreur: ${error.message}`);
    },
  });

  const updateMutation = trpc.admin.formations.update.useMutation({
    onSuccess: () => {
      toast.success("Formation mise à jour avec succès");
      utils.admin.formations.getAll.invalidate();
      closeDialog();
    },
    onError: (error) => {
      toast.error(`Erreur: ${error.message}`);
    },
  });

  const deleteMutation = trpc.admin.formations.delete.useMutation({
    onSuccess: () => {
      toast.success("Formation supprimée avec succès");
      utils.admin.formations.getAll.invalidate();
    },
    onError: (error) => {
      toast.error(`Erreur: ${error.message}`);
    },
  });

  const openCreateDialog = () => {
    setEditingFormation(null);
    setFormData({
      title: "",
      slug: "",
      degree: "",
      duration: "",
      description: "",
      objectives: "",
      careers: "",
      image: "",
      websiteUrl: "",
      responsibleName: "",
      responsibleEmail: "",
      responsiblePhone: "",
      sectors: "",
      establishmentId: "",
      published: "draft",
    });
    setIsDialogOpen(true);
  };

  const openEditDialog = (formation: any) => {
    setEditingFormation(formation);
    setFormData({
      title: formation.title,
      slug: formation.slug,
      degree: formation.degree || "",
      duration: formation.duration || "",
      description: formation.description || "",
      objectives: formation.objectives || "",
      careers: formation.careers || "",
      image: formation.image || "",
      websiteUrl: formation.websiteUrl || "",
      responsibleName: formation.responsibleName || "",
      responsibleEmail: formation.responsibleEmail || "",
      responsiblePhone: formation.responsiblePhone || "",
      sectors: formation.sectors || "",
      establishmentId: formation.establishmentId?.toString() || "",
      published: formation.published,
    });
    setIsDialogOpen(true);
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setEditingFormation(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const data = {
      ...formData,
      establishmentId: formData.establishmentId ? parseInt(formData.establishmentId) : undefined,
    };

    if (editingFormation) {
      updateMutation.mutate({
        id: editingFormation.id,
        ...data,
      });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleDelete = (id: number, title: string) => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer "${title}" ?`)) {
      deleteMutation.mutate({ id });
    }
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  };

  const handleTitleChange = (title: string) => {
    setFormData({ ...formData, title, slug: generateSlug(title) });
  };

  const filteredFormations = formationsList.filter((formation) =>
    formation.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (formation.degree && formation.degree.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  if (isLoading) {
    return (
      <Card>
        <CardContent className="py-10">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Chargement des formations...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5" />
                Gestion des Formations
              </CardTitle>
              <CardDescription>
                {formationsList.length} formation{formationsList.length > 1 ? "s" : ""} au total
              </CardDescription>
            </div>
            <Button onClick={openCreateDialog}>
              <Plus className="h-4 w-4 mr-2" />
              Nouvelle Formation
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher par titre ou diplôme..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Titre</TableHead>
                  <TableHead>Diplôme</TableHead>
                  <TableHead>Établissement</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredFormations.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-10 text-muted-foreground">
                      Aucune formation trouvée
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredFormations.map((formation) => {
                    const establishment = establishments.find((e: any) => e.id === formation.establishmentId);
                    return (
                      <TableRow key={formation.id}>
                        <TableCell className="font-medium">{formation.title}</TableCell>
                        <TableCell>
                          <span className="inline-flex items-center rounded-full px-2 py-1 text-xs font-medium bg-blue-50 text-blue-700">
                            {formation.degree}
                          </span>
                        </TableCell>
                        <TableCell>{establishment?.shortName || establishment?.name || "-"}</TableCell>
                        <TableCell>
                          <span
                            className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                              formation.published === "published"
                                ? "bg-green-50 text-green-700"
                                : "bg-gray-50 text-gray-700"
                            }`}
                          >
                            {formation.published === "published" ? "Publié" : "Brouillon"}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setLocation(`/admin/formations/${formation.id}/content`)}
                              title="Gérer le contenu"
                            >
                              <FileText className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => openEditDialog(formation)}
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDelete(formation.id, formation.title)}
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingFormation ? "Modifier la formation" : "Nouvelle formation"}
            </DialogTitle>
            <DialogDescription>
              Remplissez les informations ci-dessous pour {editingFormation ? "modifier" : "créer"} une formation
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Section: Informations générales */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2">Informations générales</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Nom de la mention *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="Ex: Mention Informatique et Technologie"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="slug">Slug (URL) *</Label>
                  <Input
                    id="slug"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="degree">Diplôme *</Label>
                  <Select
                    value={formData.degree}
                    onValueChange={(value) => setFormData({ ...formData, degree: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Licence">Licence</SelectItem>
                      <SelectItem value="Master">Master</SelectItem>
                      <SelectItem value="Doctorat">Doctorat</SelectItem>
                      <SelectItem value="DUT">DUT</SelectItem>
                      <SelectItem value="Ingénieur">Ingénieur</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="duration">Durée</Label>
                  <Input
                    id="duration"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    placeholder="Ex: 3 ans"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="establishmentId">Établissement</Label>
                  <Select
                    value={formData.establishmentId}
                    onValueChange={(value) => setFormData({ ...formData, establishmentId: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      {establishments.map((est: any) => (
                        <SelectItem key={est.id} value={est.id.toString()}>
                          {est.shortName || est.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="objectives">Objectifs</Label>
                <Textarea
                  id="objectives"
                  value={formData.objectives}
                  onChange={(e) => setFormData({ ...formData, objectives: e.target.value })}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="careers">Débouchés professionnels</Label>
                <Textarea
                  id="careers"
                  value={formData.careers}
                  onChange={(e) => setFormData({ ...formData, careers: e.target.value })}
                  rows={3}
                />
              </div>
            </div>

            {/* Section: Responsable de la mention */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2">Responsable de la mention</h3>
              
              <div className="space-y-2">
                <Label htmlFor="responsibleName">Nom du responsable</Label>
                <Input
                  id="responsibleName"
                  value={formData.responsibleName}
                  onChange={(e) => setFormData({ ...formData, responsibleName: e.target.value })}
                  placeholder="Ex: ANDRIAMAROZAKANIAINA Tahiry"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="responsibleEmail">Email</Label>
                  <Input
                    id="responsibleEmail"
                    type="email"
                    value={formData.responsibleEmail}
                    onChange={(e) => setFormData({ ...formData, responsibleEmail: e.target.value })}
                    placeholder="tahiry.andriamarozakaniaina@univ-antananarivo.mg"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="responsiblePhone">Téléphone</Label>
                  <Input
                    id="responsiblePhone"
                    value={formData.responsiblePhone}
                    onChange={(e) => setFormData({ ...formData, responsiblePhone: e.target.value })}
                    placeholder="234 72 418 26"
                  />
                </div>
              </div>
            </div>

            {/* Section: Informations complémentaires */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2">Informations complémentaires</h3>
              
              <div className="space-y-2">
                <Label htmlFor="websiteUrl">Site web du laboratoire</Label>
                <Input
                  id="websiteUrl"
                  type="url"
                  value={formData.websiteUrl}
                  onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                  placeholder="http://mit.univ-antananarivo.mg"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sectors">Secteurs d'application</Label>
                <Input
                  id="sectors"
                  value={formData.sectors}
                  onChange={(e) => setFormData({ ...formData, sectors: e.target.value })}
                  placeholder="Informatique, Statistiques, NTIC (séparés par des virgules)"
                />
              </div>

              <ImageUploader
                value={formData.image}
                onChange={(url) => setFormData({ ...formData, image: url })}
                label="Image de la formation"
                description="Cliquez ou glissez-déposez une image pour la formation"
              />
            </div>

            {/* Section: Publication */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2">Publication</h3>
              
              <div className="space-y-2">
                <Label htmlFor="published">Statut *</Label>
                <Select
                  value={formData.published}
                  onValueChange={(value: "draft" | "published") =>
                    setFormData({ ...formData, published: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Brouillon</SelectItem>
                    <SelectItem value="published">Publié</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={closeDialog}>
                Annuler
              </Button>
              <Button 
                type="submit"
                disabled={createMutation.isPending || updateMutation.isPending}
              >
                {createMutation.isPending || updateMutation.isPending ? "Enregistrement..." : "Enregistrer"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
