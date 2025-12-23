import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Banknote, Calendar, FileText, Info } from "lucide-react";

export default function Bourses() {
  return (
    <Layout>
      <section className="bg-emerald-50 py-16">
        <div className="container">
          <h1 className="font-serif text-4xl font-bold text-gray-900 mb-4">Bourses d'Études</h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Informations sur les allocations d'études et les aides financières pour les étudiants.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container max-w-4xl">
          
          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 mb-12 rounded-r-lg">
            <div className="flex items-start gap-4">
              <Info className="h-6 w-6 text-blue-600 mt-1" />
              <div>
                <h3 className="font-bold text-blue-900 text-lg mb-2">Communiqué Important</h3>
                <p className="text-blue-800">
                  La distribution des bourses pour le mois de Décembre débutera le <strong>20 Janvier 2026</strong>. 
                  Veuillez vous munir de votre carte d'étudiant et de votre CIN.
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-emerald-600" /> Critères d'Éligibilité
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-600 list-disc list-inside">
                  <li>Être inscrit régulièrement à l'Université</li>
                  <li>Assiduité aux cours et aux examens</li>
                  <li>Ne pas être redoublant plus d'une fois par cycle</li>
                  <li>Âge limite : 25 ans (Licence), 28 ans (Master)</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-emerald-600" /> Calendrier de Paiement
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex justify-between border-b pb-2">
                    <span className="text-gray-600">1ère tranche (4 mois)</span>
                    <span className="font-medium">Mars</span>
                  </li>
                  <li className="flex justify-between border-b pb-2">
                    <span className="text-gray-600">2ème tranche (3 mois)</span>
                    <span className="font-medium">Juillet</span>
                  </li>
                  <li className="flex justify-between border-b pb-2">
                    <span className="text-gray-600">3ème tranche (3 mois)</span>
                    <span className="font-medium">Novembre</span>
                  </li>
                  <li className="flex justify-between pt-2">
                    <span className="text-gray-600">Équipement</span>
                    <span className="font-medium">Mars</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <h3 className="text-xl font-bold mb-6">Digitalisation des Bourses</h3>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              L'Université d'Antananarivo passe au paiement digital via Paositra Money. Activez votre compte dès maintenant.
            </p>
            <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700">
              Activer mon compte Paositra Money
            </Button>
          </div>

        </div>
      </section>
    </Layout>
  );
}
