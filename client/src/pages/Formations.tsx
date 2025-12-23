import Layout from "@/components/Layout";
import { Input } from "@/components/ui/input";
import { Search, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { useState } from "react";

export default function Formations() {
  const [searchQuery, setSearchQuery] = useState("");
  
  // Récupérer les formations depuis la base de données
  const { data: allFormations = [], isLoading } = trpc.cms.getAllFormations.useQuery();
  
  const formations = allFormations
    .filter((f: any) => f.published === "published")
    .filter((f: any) => 
      searchQuery === "" || 
      f.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.description?.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .map((f: any) => ({
      id: f.slug,
      nom: f.title,
      image: f.image || "/images/building1.jpg",
      link: `/formations/${f.id}`
    }));
  
  // Fallback vers les données statiques si la base est vide
  const etablissements = formations.length > 0 ? formations : [
    {
      id: "fdsp",
      nom: "Faculté de Droit et des Sciences Politiques",
      image: "/images/establishments/building1.jpg",
      link: "/formations/fdsp"
    },
    {
      id: "egs",
      nom: "Faculté d'Economie, de Gestion et de Sociologie",
      image: "/images/establishments/building2.jpg",
      link: "/formations/egs"
    },
    {
      id: "flsh",
      nom: "Faculté des Lettres et Sciences Humaines",
      image: "/images/establishments/building1.jpg",
      link: "/formations/flsh"
    },
    {
      id: "sciences",
      nom: "Faculté des Sciences",
      image: "/images/establishments/building2.jpg",
      link: "/formations/sciences"
    },
    {
      id: "medecine",
      nom: "Faculté de Médecine",
      image: "/images/establishments/building1.jpg",
      link: "/formations/medecine"
    },
    {
      id: "espa",
      nom: "École Supérieure Polytechnique d'Antananarivo",
      image: "/images/establishments/building2.jpg",
      link: "/formations/espa"
    },
    {
      id: "essa",
      nom: "École Supérieure des Sciences Agronomiques",
      image: "/images/establishments/building1.jpg",
      link: "/formations/essa"
    },
    {
      id: "ens",
      nom: "École Normale Supérieure",
      image: "/images/establishments/building2.jpg",
      link: "/formations/ens"
    },
    {
      id: "iesav",
      nom: "Institut d'Enseignement Supérieur d'Antsirabe",
      image: "/images/establishments/building1.jpg",
      link: "/formations/iesav"
    },
    {
      id: "iessi",
      nom: "Institut d'Enseignement Supérieur de Soavinandriana",
      image: "/images/establishments/building2.jpg",
      link: "/formations/iessi"
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/formations-header.jpg" 
            alt="Campus Université d'Antananarivo" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative z-10 text-center">
          <div className="flex items-center justify-center gap-2 text-sm uppercase tracking-wider mb-4">
            <Link href="/" className="hover:text-[#e31e24] transition-colors">Accueil</Link>
            <span>&gt;</span>
            <span>Formations</span>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl font-bold">Nos Établissements</h1>
        </div>
      </section>

      {/* Directory Section */}
      <section className="py-20 bg-white">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="font-serif text-4xl font-bold text-gray-900 mb-2">Annuaire des Facultés & Écoles</h2>
              <div className="h-1 w-20 bg-[#e31e24]"></div>
            </div>
            <div className="relative w-full md:w-72">
              <Input 
                type="text" 
                placeholder="Rechercher..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-4 pr-10 py-6 rounded-none border-gray-200 focus:border-[#e31e24] focus:ring-0"
              />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {etablissements.map((etab) => (
              <Link key={etab.id} href={etab.link}>
                <div className="group cursor-pointer">
                  <div className="relative overflow-hidden mb-4 aspect-[4/3]">
                    <img 
                      src={etab.image} 
                      alt={etab.nom}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                  </div>
                  <div className="flex justify-between items-center border-b border-gray-200 pb-4 group-hover:border-[#e31e24] transition-colors">
                    <h3 className="font-serif text-lg font-bold text-gray-900 group-hover:text-[#e31e24] transition-colors pr-4">
                      {etab.nom}
                    </h3>
                    <div className="h-8 w-8 rounded-full border border-gray-300 flex items-center justify-center group-hover:bg-[#e31e24] group-hover:border-[#e31e24] transition-all shrink-0">
                      <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-[#1a1a1a] text-white">
        <div className="container max-w-7xl mx-auto px-4 text-center">
          <img 
            src="/images/logo-white.png" 
            alt="Logo" 
            className="h-20 mx-auto mb-8 opacity-90"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">L'Excellence Académique au Cœur de l'Océan Indien</h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-10">
            Rejoignez une communauté de plus de 30 000 étudiants et profitez d'un enseignement de qualité reconnu internationalement.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-[#e31e24] text-white px-8 py-4 font-bold hover:bg-[#c4191f] transition-colors uppercase tracking-wider text-sm">
              Candidater maintenant
            </button>
            <button className="border border-gray-600 text-white px-8 py-4 font-bold hover:bg-white hover:text-black transition-colors uppercase tracking-wider text-sm">
              Demander une bourse
            </button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
