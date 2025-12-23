import Layout from "@/components/Layout";
import { trpc } from "@/lib/trpc";
import { Link, useRoute } from "wouter";
import { Mail, Phone, Globe, MapPin, Clock, GraduationCap, ArrowLeft } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import BlockRenderer from "@/components/BlockRenderer";

export default function FormationDetail() {
  const [match, params] = useRoute("/formations/:slug");
  const slug = params?.slug || "";

  const { data: formations = [] } = trpc.cms.getAllFormations.useQuery();
  const formation = formations.find((f: any) => f.slug === slug || f.id.toString() === slug);

  const { data: blocks = [] } = trpc.cms.getFormationBlocks.useQuery(
    { formationId: formation?.id || 0 },
    { enabled: !!formation?.id }
  );

  if (!formation) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="text-4xl font-bold mb-4">Formation non trouvée</h1>
          <p className="text-muted-foreground mb-8">
            La formation que vous recherchez n'existe pas ou a été supprimée.
          </p>
          <Link href="/formations">
            <Button>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour aux formations
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={formation.image || "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80"}
            alt={formation.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        </div>
        <div className="relative z-10 container max-w-7xl mx-auto px-4 pt-20">
          <div className="flex items-center gap-2 text-sm uppercase tracking-wider mb-4 text-gray-300">
            <Link href="/" className="hover:text-white transition-colors">
              Accueil
            </Link>
            <span>&gt;</span>
            <Link href="/formations" className="hover:text-white transition-colors">
              Formations
            </Link>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">
            {formation.title}
          </h1>
          <div className="flex flex-wrap gap-4 text-lg">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5" />
              <span>{formation.degree}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              <span>{formation.duration}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Description */}
              {formation.description && (
                <div>
                  <h2 className="text-3xl font-bold mb-6">Présentation</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {formation.description}
                  </p>
                </div>
              )}

              {/* Objectifs */}
              {formation.objectives && (
                <div>
                  <h2 className="text-3xl font-bold mb-6">Objectifs</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-line">
                    {formation.objectives}
                  </p>
                </div>
              )}

              {/* Débouchés */}
              {formation.careers && (
                <div>
                  <h2 className="text-3xl font-bold mb-6">Débouchés professionnels</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-line">
                    {formation.careers}
                  </p>
                </div>
              )}

              {/* Contenu Dynamique (Blocs) */}
              {blocks.length > 0 && (
                <div>
                  <h2 className="text-3xl font-bold mb-6">Informations complémentaires</h2>
                  <BlockRenderer blocks={blocks} />
                </div>
              )}
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-6">
              {/* Responsable de la mention */}
              {formation.responsibleName && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl">Responsable de la mention</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="font-semibold text-lg">{formation.responsibleName}</p>
                    {formation.responsibleEmail && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Mail className="h-4 w-4" />
                        <a
                          href={`mailto:${formation.responsibleEmail}`}
                          className="hover:text-primary transition-colors"
                        >
                          {formation.responsibleEmail}
                        </a>
                      </div>
                    )}
                    {formation.responsiblePhone && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Phone className="h-4 w-4" />
                        <a
                          href={`tel:${formation.responsiblePhone}`}
                          className="hover:text-primary transition-colors"
                        >
                          {formation.responsiblePhone}
                        </a>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Informations pratiques */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Informations pratiques</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm font-semibold text-muted-foreground mb-1">Diplôme</p>
                    <p className="font-medium">{formation.degree}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-muted-foreground mb-1">Durée</p>
                    <p className="font-medium">{formation.duration}</p>
                  </div>
                  {formation.sectors && (
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground mb-1">
                        Secteurs d'application
                      </p>
                      <p className="font-medium">{formation.sectors}</p>
                    </div>
                  )}
                  {formation.websiteUrl && (
                    <div>
                      <a
                        href={formation.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-primary hover:underline"
                      >
                        <Globe className="h-4 w-4" />
                        Site web du laboratoire
                      </a>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* CTA */}
              <Card className="bg-primary text-primary-foreground">
                <CardContent className="pt-6">
                  <h3 className="text-xl font-bold mb-3">Intéressé(e) ?</h3>
                  <p className="mb-4 text-sm opacity-90">
                    Contactez-nous pour plus d'informations sur cette formation.
                  </p>
                  <Link href="/contacts">
                    <Button variant="secondary" className="w-full">
                      Nous contacter
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Back to Formations */}
      <section className="py-12 bg-muted/30">
        <div className="container max-w-7xl mx-auto px-4">
          <Link href="/formations">
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour aux formations
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
