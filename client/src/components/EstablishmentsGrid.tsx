import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function EstablishmentsGrid() {
  const establishments = [
    {
      name: "Faculté de Droit et Sciences Politiques",
      shortName: "FDSP",
      image: "/images/establishments/building1.jpg",
      description: "Formation des juristes et politologues de haut niveau."
    },
    {
      name: "Faculté d'Économie, de Gestion et de Sociologie",
      shortName: "EGS",
      image: "/images/establishments/building2.jpg",
      description: "Excellence en sciences économiques et sociales."
    },
    {
      name: "Faculté des Sciences",
      shortName: "Sciences",
      image: "/images/establishments/building1.jpg",
      description: "Recherche fondamentale et appliquée."
    },
    {
      name: "Faculté des Lettres et Sciences Humaines",
      shortName: "FLSH",
      image: "/images/establishments/building2.jpg",
      description: "Langues, communication et sciences humaines."
    },
    {
      name: "Faculté de Médecine",
      shortName: "Médecine",
      image: "/images/establishments/building1.jpg",
      description: "Formation médicale, pharmacie et paramédicale."
    },
    {
      name: "École Supérieure Polytechnique",
      shortName: "ESPA",
      image: "/images/establishments/building2.jpg",
      description: "Ingénierie et technologies de pointe."
    },
    {
      name: "École Supérieure des Sciences Agronomiques",
      shortName: "ESSA",
      image: "/images/establishments/building1.jpg",
      description: "Agronomie, environnement et agroalimentaire."
    },
    {
      name: "École Normale Supérieure",
      shortName: "ENS",
      image: "/images/establishments/building2.jpg",
      description: "Formation des enseignants et éducateurs."
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {establishments.map((etab, index) => (
        <Link key={index} href="/formations">
          <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 overflow-hidden h-full">
            <CardContent className="p-0 flex flex-col h-full">
              {/* Image de fond */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={etab.image} 
                  alt={etab.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-xs font-bold text-yellow-400 uppercase tracking-wider">{etab.shortName}</span>
                  <h3 className="font-serif text-lg font-bold text-white mt-1 line-clamp-2">
                    {etab.name}
                  </h3>
                </div>
              </div>
              
              {/* Contenu */}
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-sm text-gray-600 mb-4 flex-1">
                  {etab.description}
                </p>
                
                <div className="flex items-center text-red-600 font-medium text-sm mt-auto opacity-0 group-hover:opacity-100 transition-all transform translate-x-[-10px] group-hover:translate-x-0">
                  Découvrir <ArrowRight className="h-4 w-4 ml-1" />
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
