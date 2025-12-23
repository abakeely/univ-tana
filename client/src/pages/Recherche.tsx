import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Microscope, FlaskConical, BookOpen, Globe } from "lucide-react";

export default function Recherche() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-20">
        <div className="container">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Recherche & Innovation</h1>
          <p className="text-xl text-slate-200 max-w-2xl">
            Une recherche dynamique au service du développement, structurée autour d'écoles doctorales et de laboratoires d'excellence.
          </p>
        </div>
      </section>

      {/* Politique de Recherche */}
      <section className="py-16">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-3xl font-bold text-gray-900 mb-6">Politique de Recherche</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Les activités de Recherche jouent un rôle très important pour l’Université d’Antananarivo. La politique de la Recherche vise à :
              </p>
              <ul className="space-y-3 text-gray-700 mb-6">
                <li className="flex items-start">
                  <ArrowRight className="h-5 w-5 text-red-600 mr-2 mt-0.5" />
                  <span>Augmenter le budget alloué à la recherche, en privilégiant les recherches d'utilité pratique.</span>
                </li>
                <li className="flex items-start">
                  <ArrowRight className="h-5 w-5 text-red-600 mr-2 mt-0.5" />
                  <span>Favoriser la diffusion et la valorisation des résultats de recherche.</span>
                </li>
                <li className="flex items-start">
                  <ArrowRight className="h-5 w-5 text-red-600 mr-2 mt-0.5" />
                  <span>Augmenter les abonnements aux journaux de recherche internationaux.</span>
                </li>
              </ul>
              <Button className="bg-red-700 hover:bg-red-800">
                Voir les appels à projets
              </Button>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
                alt="Laboratoire de recherche" 
                className="rounded-lg shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-lg shadow-lg max-w-xs border-t-4 border-red-600">
                <p className="font-bold text-gray-900">Cellule de Soutien (CSFR)</p>
                <p className="text-sm text-gray-600 mt-2">Accompagne les chercheurs dans la rédaction et la publication scientifique.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Écoles Doctorales */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold text-gray-900 mb-12 text-center">Nos Écoles Doctorales</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Microscope className="h-10 w-10 text-blue-600 mb-4" />
                <CardTitle>Sciences de la Vie et de l'Environnement</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm">
                  Biodiversité, écologie, santé, agriculture et développement durable.
                </p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <FlaskConical className="h-10 w-10 text-green-600 mb-4" />
                <CardTitle>Ingénierie et Géosciences</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm">
                  Sciences de l'ingénieur, mines, géologie, énergies renouvelables.
                </p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <BookOpen className="h-10 w-10 text-purple-600 mb-4" />
                <CardTitle>Sciences Humaines et Sociales</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm">
                  Histoire, sociologie, économie, droit, langues et communication.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Partenariats et Projets */}
      <section className="py-16">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold text-gray-900 mb-8">Projets & Partenariats</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="p-6 flex gap-4">
                <div className="bg-blue-100 p-3 rounded-full h-fit">
                  <Globe className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Projets ARES</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Financement de mini-projets de recherche interuniversitaires pour le développement (Agriculture, Sécurité alimentaire).
                  </p>
                  <a href="#" className="text-blue-600 text-sm font-medium hover:underline">En savoir plus</a>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 flex gap-4">
                <div className="bg-green-100 p-3 rounded-full h-fit">
                  <Globe className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Coopérations Internationales</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Partenariats avec des universités en Afrique du Sud (Cape Town, UKZN) sur la biodiversité et l'astronomie (SKA).
                  </p>
                  <a href="#" className="text-green-600 text-sm font-medium hover:underline">Voir les partenaires</a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
}
