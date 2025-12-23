import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Home, HeartPulse, Trophy, MapPin, Bus, Utensils } from "lucide-react";
import { MapView } from "@/components/Map";
import { useRef } from "react";

export default function Campus() {
  const mapRef = useRef<google.maps.Map | null>(null);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-green-900 text-white py-20">
        <div className="container">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Vivre au Campus</h1>
          <p className="text-xl text-green-100 max-w-2xl">
            Un environnement d'études privilégié au cœur d'Ankatso, offrant logement, santé, sport et culture.
          </p>
        </div>
      </section>

      {/* Services Principaux */}
      <section className="py-16">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Logement */}
            <Card className="border-t-4 border-t-green-600 hover:shadow-lg transition-shadow">
              <CardHeader>
                <Home className="h-10 w-10 text-green-600 mb-4" />
                <CardTitle className="text-xl">Logement Universitaire</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4 text-sm">
                  Géré par le CROUA (Centre Régional des Œuvres Universitaires d’Antananarivo). Les demandes se font lors de la pré-inscription.
                </p>
                <div className="bg-gray-50 p-3 rounded text-xs text-gray-500">
                  <strong>Contact CROUA :</strong> +261 20 22 301 92 (Tsimbazaza)
                </div>
              </CardContent>
            </Card>

            {/* Santé */}
            <Card className="border-t-4 border-t-red-600 hover:shadow-lg transition-shadow">
              <CardHeader>
                <HeartPulse className="h-10 w-10 text-red-600 mb-4" />
                <CardTitle className="text-xl">Santé & Prévention</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4 text-sm">
                  Le Service Médico-Social (SMS) assure consultations, soins dentaires et visites médicales.
                </p>
                <ul className="text-sm text-gray-600 list-disc list-inside space-y-1">
                  <li>Consultations externes</li>
                  <li>Dentisterie</li>
                  <li>Visite médicale annuelle</li>
                </ul>
              </CardContent>
            </Card>

            {/* Sport & Culture */}
            <Card className="border-t-4 border-t-blue-600 hover:shadow-lg transition-shadow">
              <CardHeader>
                <Trophy className="h-10 w-10 text-blue-600 mb-4" />
                <CardTitle className="text-xl">Sport & Culture</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4 text-sm">
                  Une vie étudiante riche avec des tournois sportifs, des événements culturels et des associations dynamiques.
                </p>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  Voir les associations étudiantes
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Carte et Accès */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-serif text-3xl font-bold text-gray-900 mb-6">Plan du Campus</h2>
              <p className="text-gray-600 mb-6">
                Le campus d'Ankatso s'étend sur plusieurs hectares et regroupe l'ensemble des facultés, la bibliothèque universitaire, et les services administratifs.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Bus className="h-6 w-6 text-gray-400 mt-1" />
                  <div>
                    <h4 className="font-bold text-gray-900">Accès Bus</h4>
                    <p className="text-sm text-gray-600">Ligne 119 (depuis 67ha/Analakely) - Terminus Ankatso</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Utensils className="h-6 w-6 text-gray-400 mt-1" />
                  <div>
                    <h4 className="font-bold text-gray-900">Restauration</h4>
                    <p className="text-sm text-gray-600">Restaurant Universitaire (RU) et cafétérias sur le campus.</p>
                  </div>
                </div>
              </div>
              <Button className="mt-8 bg-green-700 hover:bg-green-800">
                Télécharger le plan (PDF)
              </Button>
            </div>
            
            {/* Carte Interactive */}
            <div className="h-[500px] rounded-xl overflow-hidden shadow-lg border border-gray-200">
              <MapView 
                initialCenter={{ lat: -18.9151964, lng: 47.5561055 }}
                initialZoom={16}
                onMapReady={(map) => {
                  mapRef.current = map;
                  // Ajouter un marqueur pour l'université
                  new google.maps.marker.AdvancedMarkerElement({
                    map,
                    position: { lat: -18.9151964, lng: 47.5561055 },
                    title: "Université d'Antananarivo",
                  });
                }}
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
