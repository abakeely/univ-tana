import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Book, Search, Clock, MapPin } from "lucide-react";

export default function Bibliotheque() {
  return (
    <Layout>
      <section className="bg-amber-50 py-16">
        <div className="container">
          <h1 className="font-serif text-4xl font-bold text-gray-900 mb-4">Bibliothèques Universitaires</h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Un réseau de documentation au service de l'enseignement et de la recherche.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          
          {/* Recherche Catalogue */}
          <div className="bg-white p-8 rounded-xl shadow-lg border mb-12 text-center">
            <h2 className="text-2xl font-bold mb-6">Catalogue en ligne</h2>
            <div className="flex max-w-2xl mx-auto gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Rechercher un livre, une thèse, un article..." 
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                />
              </div>
              <Button className="bg-amber-700 hover:bg-amber-800">Rechercher</Button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Bibliothèque Centrale */}
            <Card className="hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Book className="h-5 w-5 text-amber-600" /> Bibliothèque Centrale
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3 text-sm text-gray-600">
                  <MapPin className="h-4 w-4 mt-1 shrink-0" />
                  <span>Campus Ankatso, derrière la Présidence</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-gray-600">
                  <Clock className="h-4 w-4 mt-1 shrink-0" />
                  <span>Lun-Ven: 8h00 - 16h00</span>
                </div>
                <p className="text-sm text-gray-500 italic">Ouvrages généraux, thèses, mémoires.</p>
              </CardContent>
            </Card>

            {/* Bibliothèque Droit */}
            <Card className="hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Book className="h-5 w-5 text-amber-600" /> Bibliothèque FDSP
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3 text-sm text-gray-600">
                  <MapPin className="h-4 w-4 mt-1 shrink-0" />
                  <span>Faculté de Droit, Bâtiment Principal</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-gray-600">
                  <Clock className="h-4 w-4 mt-1 shrink-0" />
                  <span>Lun-Ven: 8h00 - 17h00</span>
                </div>
                <p className="text-sm text-gray-500 italic">Codes juridiques, revues de droit, jurisprudence.</p>
              </CardContent>
            </Card>

            {/* Bibliothèque Sciences */}
            <Card className="hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Book className="h-5 w-5 text-amber-600" /> Bibliothèque Sciences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3 text-sm text-gray-600">
                  <MapPin className="h-4 w-4 mt-1 shrink-0" />
                  <span>Faculté des Sciences</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-gray-600">
                  <Clock className="h-4 w-4 mt-1 shrink-0" />
                  <span>Lun-Ven: 8h00 - 16h30</span>
                </div>
                <p className="text-sm text-gray-500 italic">Ouvrages scientifiques, revues spécialisées.</p>
              </CardContent>
            </Card>
          </div>

        </div>
      </section>
    </Layout>
  );
}
