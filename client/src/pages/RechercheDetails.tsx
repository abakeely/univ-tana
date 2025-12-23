import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Users, Award, Microscope } from "lucide-react";

export default function RechercheDetails() {
  return (
    <Layout>
      <section className="bg-slate-50 py-16">
        <div className="container">
          <h1 className="font-serif text-4xl font-bold text-gray-900 mb-4">Ressources pour la Recherche</h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Outils, formulaires et accompagnement pour les chercheurs et doctorants.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container grid md:grid-cols-2 gap-8">
          
          {/* Formulaires */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-600" /> Formulaires de Pré-projet
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4 text-sm">
                Téléchargez les modèles de documents pour soumettre vos projets de recherche aux appels d'offres.
              </p>
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" /> Canevas de projet standard (Word)
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" /> Modèle de budget prévisionnel (Excel)
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Doctoriales */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-purple-600" /> Doctoriales
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4 text-sm">
                Les Doctoriales sont des événements annuels permettant aux doctorants de présenter leurs travaux et de réseauter.
              </p>
              <div className="bg-purple-50 p-3 rounded text-sm text-purple-800 mb-4">
                <strong>Prochaine édition :</strong> Octobre 2026
              </div>
              <Button variant="link" className="p-0 h-auto text-purple-600">Voir les archives des doctoriales</Button>
            </CardContent>
          </Card>

          {/* Promotion */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-orange-600" /> Promotion & Publications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4 text-sm">
                Valorisation des résultats de recherche à travers des publications, brevets et conférences.
              </p>
              <Button variant="outline" className="w-full">Accéder au portail des publications</Button>
            </CardContent>
          </Card>

          {/* Cellule de Soutien */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Microscope className="h-5 w-5 text-green-600" /> Cellule de Soutien (CSFR)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4 text-sm">
                Accompagnement méthodologique, aide à la rédaction scientifique et recherche de financements.
              </p>
              <Button className="w-full bg-green-700 hover:bg-green-800">Prendre rendez-vous</Button>
            </CardContent>
          </Card>

        </div>
      </section>
    </Layout>
  );
}
