import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Radio, Tv, Play, ExternalLink, Mic2, Video } from "lucide-react";

export default function MediaSection() {
  return (
    <section className="py-24 bg-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/sound-waves.png')]" />
      </div>

      <div className="container relative z-10">
        <div className="text-center mb-16">
          <span className="text-red-500 font-bold tracking-wider uppercase text-sm">Médias Universitaires</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mt-2">
            Au Cœur de l'Information
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Restez connecté à la vie du campus grâce à nos médias officiels. Actualités, culture, débats et événements en direct.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Radio Card */}
          <Card className="bg-gray-800 border-gray-700 overflow-hidden group hover:border-red-600 transition-colors duration-300">
            <div className="relative h-48 bg-gradient-to-br from-red-900 to-gray-900 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 opacity-30 group-hover:opacity-50 transition-opacity">
                <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80')] bg-cover bg-center mix-blend-overlay" />
              </div>
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
                  <Mic2 className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold font-serif">RUA 107.FM</h3>
                <p className="text-red-200 text-sm">La Voix des Étudiants</p>
              </div>
            </div>
            <CardContent className="p-8 text-center">
              <p className="text-gray-400 mb-8">
                Écoutez en direct les émissions culturelles, les débats académiques et toute l'actualité du campus universitaire d'Ambohitsaina.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-red-600 hover:bg-red-700 text-white gap-2 w-full sm:w-auto">
                  <Play className="h-4 w-4" /> Écouter le Direct
                </Button>
                <Button variant="outline" className="border-gray-600 text-gray-300 hover:text-white hover:bg-gray-700 gap-2 w-full sm:w-auto">
                  <Radio className="h-4 w-4" /> Grille des Programmes
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* TV Card */}
          <Card className="bg-gray-800 border-gray-700 overflow-hidden group hover:border-blue-600 transition-colors duration-300">
            <div className="relative h-48 bg-gradient-to-br from-blue-900 to-gray-900 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 opacity-30 group-hover:opacity-50 transition-opacity">
                <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1586899028174-e7098604235b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80')] bg-cover bg-center mix-blend-overlay" />
              </div>
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
                  <Video className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold font-serif">UA TV</h3>
                <p className="text-blue-200 text-sm">Le Regard Universitaire</p>
              </div>
            </div>
            <CardContent className="p-8 text-center">
              <p className="text-gray-400 mb-8">
                Retrouvez les reportages, les conférences filmées et les documentaires réalisés par l'équipe audiovisuelle de l'université.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2 w-full sm:w-auto">
                  <Tv className="h-4 w-4" /> Regarder sur Facebook
                </Button>
                <Button variant="outline" className="border-gray-600 text-gray-300 hover:text-white hover:bg-gray-700 gap-2 w-full sm:w-auto">
                  <ExternalLink className="h-4 w-4" /> Chaîne YouTube
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
