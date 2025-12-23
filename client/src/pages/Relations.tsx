import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Globe, Handshake, Building2, GraduationCap } from "lucide-react";
import PartnersSlider from "@/components/PartnersSlider";

export default function Relations() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-purple-900 text-white py-20">
        <div className="container">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Relations Internationales</h1>
          <p className="text-xl text-purple-100 max-w-2xl">
            Une université ouverte sur le monde, développant des partenariats stratégiques pour la mobilité et la recherche.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-3xl font-bold text-gray-900 mb-6">Notre Stratégie d'Ouverture</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                La Direction des Relations Internationales et du Partenariat (DRIP) œuvre pour le rayonnement de l'Université d'Antananarivo à travers le monde.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Nous encourageons la mobilité des étudiants et des enseignants-chercheurs, ainsi que le montage de projets de coopération scientifique d'envergure.
              </p>
              <div className="flex gap-4">
                <Button className="bg-purple-700 hover:bg-purple-800">
                  Devenir partenaire
                </Button>
                <Button variant="outline" className="border-purple-700 text-purple-700 hover:bg-purple-50">
                  Guide de la mobilité
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-purple-50 border-none">
                <CardContent className="p-6 text-center">
                  <Globe className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-purple-900">50+</div>
                  <div className="text-xs text-purple-700 uppercase">Accords Internationaux</div>
                </CardContent>
              </Card>
              <Card className="bg-blue-50 border-none">
                <CardContent className="p-6 text-center">
                  <GraduationCap className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-blue-900">200+</div>
                  <div className="text-xs text-blue-700 uppercase">Étudiants en mobilité</div>
                </CardContent>
              </Card>
              <Card className="bg-green-50 border-none">
                <CardContent className="p-6 text-center">
                  <Handshake className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-green-900">15</div>
                  <div className="text-xs text-green-700 uppercase">Projets de recherche</div>
                </CardContent>
              </Card>
              <Card className="bg-orange-50 border-none">
                <CardContent className="p-6 text-center">
                  <Building2 className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-orange-900">10</div>
                  <div className="text-xs text-orange-700 uppercase">Réseaux universitaires</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Slider Partenaires Internationaux */}
      <PartnersSlider />

      {/* Partenaires Institutionnels */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold text-gray-900 mb-12 text-center">Nos Partenaires Institutionnels</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Agence Universitaire de la Francophonie (AUF)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm">
                  Soutien à la formation, à la recherche et à la gouvernance universitaire. Accès aux campus numériques.
                </p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">ARES (Belgique)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm">
                  Académie de Recherche et d'Enseignement Supérieur. Financement de projets de coopération au développement.
                </p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Service de Coopération et d'Action Culturelle (SCAC)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm">
                  Ambassade de France. Bourses d'études et appui à la recherche scientifique.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
}
