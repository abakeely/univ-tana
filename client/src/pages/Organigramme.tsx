import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { User, Users, Network, Building2, ChevronRight, GraduationCap, Briefcase, Globe, BookOpen, Activity, UserCheck } from "lucide-react";

export default function Organigramme() {
  // Données mises à jour avec les noms officiels et photos
  const leadership = [
    {
      role: "Président de l'Université",
      nom: "M. Rivoarison RANDRIANASOLO",
      image: "/images/team/president.jpg",
      description: "Président de l'Université d'Antananarivo"
    },
    {
      role: "Vice-Président RH & Affaires Académiques",
      nom: "M. Richard RANARIVONY",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80", // Placeholder
      description: "En charge des Ressources Humaines et des Affaires Académiques"
    },
    {
      role: "Vice-Président Recherche & Innovation",
      nom: "Mme Nantenaina RABETOKOTANY",
      image: "/images/team/vp_recherche.jpg",
      description: "En charge de la Recherche et de l'Innovation"
    },
    {
      role: "Vice-Président Relations Internationales",
      nom: "M. John Alberto Bam RAZAFINDRABE",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80", // Placeholder
      description: "En charge des Relations Internationales, du Patrimoine et des Affaires Externes"
    },
    {
      role: "Coordonnateur Général",
      nom: "M. Tojonirina ANDRIAMBININTSOA RANAIVOSON",
      image: "/images/team/coord_general.jpg",
      description: "Ayant rang de Vice-Président"
    },
    {
      role: "Directeur de Cabinet",
      nom: "M. Victor James RAKOTOARISOA",
      image: "/images/team/dir_cabinet.jpg",
      description: "Ayant rang de Vice-Président"
    }
  ];

  const poles = [
    {
      title: "VP Ressources Humaines & Affaires Académiques",
      responsable: "M. Richard RANARIVONY",
      icon: Users,
      color: "blue",
      directions: [
        { nom: "Direction des Systèmes d'Information et du Numérique (DSIN)", chef: "M. RANDRIANOMENJANAHARY Rado Abraham", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
        { nom: "Direction des Ressources Humaines (DRH)", chef: "Mme RAKOTOARISOA Voaliniaina Heliarinivo", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
        { nom: "Direction de l'Apprentissage et de l'Enseignement (DAE)", chef: "M. ANDRIAMAMONJY Alfred", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
        { nom: "Direction des Examens Nationaux (DEN)", chef: "M. RALAIVAO Harinaivo", img: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" }
      ]
    },
    {
      title: "VP Recherche & Innovation",
      responsable: "Mme Nantenaina RABETOKOTANY",
      icon: Network,
      color: "purple",
      directions: [
        { nom: "Direction de la Valorisation, Transfert Tech. & Innovation (DVTTCI)", chef: "M. RANDRIATEFISON Nirilalaina", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
        { nom: "Direction de la Recherche Doctorale (DRD)", chef: "M. RANDRIAMAROSON Rivo Mahandrisoa", img: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
        { nom: "Direction Documentation, Publications & Édition (DDPIE)", chef: "Mme RAZAFIARIMANGA Zara Nomentsoa", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" }
      ]
    },
    {
      title: "VP Relations Internationales & Patrimoine",
      responsable: "M. John Alberto Bam RAZAFINDRABE",
      icon: Globe,
      color: "green",
      directions: [
        { nom: "Direction Patrimoine, Logistique, Hygiène & Sécurité (DPLHS)", chef: "Mme RAZAFINANDRIANA Vorombato Nelly Annie", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
        { nom: "Direction Relations Internationales & Partenariat (DRIP)", chef: "Mme RAZANAMANANA Haja Lalao", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
        { nom: "Direction Affaires Juridiques & Institutionnelles (DAJI)", chef: "Mme RABARIJAONA Rojo Raharisoa", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" }
      ]
    },
    {
      title: "Coordination Générale",
      responsable: "M. Tojonirina A. RANAIVOSON",
      icon: Activity,
      color: "orange",
      directions: [
        { nom: "Direction des Affaires Financières (DAF)", chef: "M. RAZAFIMAHERY Andry Fenosoa", img: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
        { nom: "Direction de la Vie Universitaire", chef: "Poste à pourvoir", img: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
        { nom: "Direction de l'Office du Sport et de la Culture (DOSC)", chef: "M. RAMBALA Narison Eric", img: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
        { nom: "Direction Communication, Marketing & RP (DCMRP)", chef: "M. Lanto Adel RAVELOARIJAONA", img: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" }
      ]
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-24 flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80" 
            alt="University Administration" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50" />
        </div>
        <div className="relative z-10 container text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 tracking-tight">Organigramme</h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto font-light">
            Découvrez l'équipe dirigeante et la structure organisationnelle de l'Université d'Antananarivo.
          </p>
        </div>
      </section>

      {/* Équipe de Direction (Cartes) */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-gray-900 mb-4">Haute Direction</h2>
            <div className="h-1 w-24 bg-[#e31e24] mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {leadership.map((dirigeant, index) => (
              <div key={index} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                <div className="relative h-80 overflow-hidden bg-gray-100">
                  <img 
                    src={dirigeant.image} 
                    alt={dirigeant.nom} 
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80"; // Fallback
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="text-xs font-bold uppercase tracking-widest mb-2 text-[#e31e24] bg-white/10 backdrop-blur-sm inline-block px-2 py-1 rounded">
                      {dirigeant.role}
                    </div>
                    <h3 className="font-serif text-xl font-bold leading-tight">{dirigeant.nom}</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {dirigeant.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Structure Hiérarchique Détaillée (Pôles & Directions) */}
      <section className="py-20 bg-gray-50">
        <div className="container max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-gray-900 mb-4">Organisation par Pôles</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              L'université est structurée autour de quatre grands pôles stratégiques, supervisant l'ensemble des directions opérationnelles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {poles.map((pole, i) => (
              <div key={i} className="flex flex-col h-full bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                {/* En-tête du Pôle */}
                <div className={`p-6 border-t-4 border-${pole.color}-600 text-center bg-white relative`}>
                  <div className={`w-14 h-14 mx-auto bg-${pole.color}-50 rounded-full flex items-center justify-center mb-4 shadow-sm`}>
                    <pole.icon className={`h-7 w-7 text-${pole.color}-600`} />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1 text-lg leading-tight min-h-[3rem] flex items-center justify-center">
                    {pole.title}
                  </h3>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mt-2">
                    Sous la supervision de
                  </p>
                  <p className="text-sm font-bold text-gray-800 mt-1">
                    {pole.responsable}
                  </p>
                </div>
                
                {/* Liste des Directions avec Photos Rondes */}
                <div className="bg-gray-50 p-5 flex-grow border-t border-gray-100">
                  <div className="space-y-4">
                    {pole.directions.map((dir, idx) => (
                      <div key={idx} className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm hover:border-gray-300 transition-colors group flex items-start gap-3">
                        <img 
                          src={dir.img} 
                          alt={dir.chef} 
                          className="w-10 h-10 rounded-full object-cover border border-gray-200 flex-shrink-0"
                        />
                        <div>
                          <div className="text-xs font-bold text-gray-800 mb-1 group-hover:text-[#e31e24] transition-colors leading-tight">
                            {dir.nom}
                          </div>
                          <div className="text-xs text-gray-500 font-medium">
                            {dir.chef}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Entités Rattachées à la Présidence */}
      <section className="py-16 bg-white">
        <div className="container max-w-5xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-gray-900 mb-10 text-center">Entités Rattachées à la Présidence</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-l-4 border-blue-600 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-lg">
                  <Briefcase className="h-5 w-5 text-blue-600" />
                  Administration Centrale
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                  <span className="text-sm font-medium text-gray-700">Agence Comptable</span>
                  <span className="text-xs text-gray-500">M. RAMAROSON Jean de Dieu</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                  <span className="text-sm font-medium text-gray-700">Coordination Nationale (CNDES)</span>
                  <span className="text-xs text-gray-500">M. RAMAROMILANTO Boromé</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                  <span className="text-sm font-medium text-gray-700">Marchés Publics (PRMP)</span>
                  <span className="text-xs text-gray-500">Mme ANDRIAMIRILALA Dera</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-red-600 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-lg">
                  <BookOpen className="h-5 w-5 text-red-600" />
                  Organes Consultatifs
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                  <span className="text-sm font-medium text-gray-700">Conseil d'Administration</span>
                  <span className="text-xs text-gray-500">Organe Délibérant</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                  <span className="text-sm font-medium text-gray-700">Conseil Scientifique</span>
                  <span className="text-xs text-gray-500">Organe Consultatif</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                  <span className="text-sm font-medium text-gray-700">Audit Interne</span>
                  <span className="text-xs text-gray-500">Contrôle & Conformité</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
}
