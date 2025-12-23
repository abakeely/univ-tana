import Layout from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Users, Building2, GraduationCap, Quote, History, Target, Gavel } from "lucide-react";

export default function Universite() {
  const presidents = [
    {
      nom: "Pr RAVELOMANANA Mamy Raoul",
      mandat: "Depuis 2019",
      decret: "Décret n°2019-711 du 10 avril 2019",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
    },
    {
      nom: "Pr RAMANOELINA Armand René Panja",
      mandat: "2013 - 2019",
      decret: "Décret n°2013-125 du 06 Mars 2013",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
    },
    {
      nom: "Pr ANDRIANTSIMAHAVANDY Abel Andriambadanaina",
      mandat: "2010 - 2013",
      decret: "Décret n° 2010-049 du 10 Février 2010",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
    },
    {
      nom: "Pr RAJAONARIVELO Paul",
      mandat: "2009 - 2010",
      decret: "Comité Intérimaire de Direction",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
    },
    {
      nom: "Mme Manorohanta Cécile Marie Ange",
      mandat: "2009",
      decret: "Présidente de l'Université",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
    },
    {
      nom: "Pr RAJERISON Wilson Adolphe",
      mandat: "2006 - 2009",
      decret: "Décret n°2006-211 du 21 Mars 2006",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
    },
    {
      nom: "Pr RAKOTOBE Pascal",
      mandat: "2001 - 2006",
      decret: "Décret n°2002-1297 du 16 Octobre 2002",
      image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
    },
    {
      nom: "Pr RAKOTOMAHANINA RALAISOA Emile",
      mandat: "1992 - 2001",
      decret: "Décret n°92-162 du 05 Février 1992",
      image: "https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
    },
    {
      nom: "Pr RAOELINA ANDRIAMBOLOLONA",
      mandat: "1988 - 1992",
      decret: "Recteur",
      image: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
    },
    {
      nom: "Pr RANJEVA Raymond",
      mandat: "1988 - 1990",
      decret: "Premier Recteur de l'Université d'Antananarivo",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
    },
    {
      nom: "Pr RAHANDRAHA Thomas",
      mandat: "1972 - 1975",
      decret: "Premier Recteur Malgache",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
    },
    {
      nom: "M. SEDAT Joris",
      mandat: "1971 - 1972",
      decret: "Recteur",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
    },
    {
      nom: "M. CORNEVIN Robert",
      mandat: "1969 - 1971",
      decret: "Recteur",
      image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
    },
    {
      nom: "M. RICHARD Claude",
      mandat: "1961 - 1969",
      decret: "Premier Recteur de l'Université de Madagascar",
      image: "https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-red-900 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-20"></div>
        <div className="container relative z-10">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 tracking-tight">L'Université</h1>
          <p className="text-xl md:text-2xl text-red-100 max-w-3xl font-light leading-relaxed">
            Héritage d'excellence, avenir d'innovation. Découvrez l'histoire et les ambitions de la première institution de Madagascar.
          </p>
        </div>
      </section>

      {/* Contenu Principal */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <Tabs defaultValue="presentation" className="space-y-12">
            <div className="flex justify-center">
              <TabsList className="grid w-full max-w-4xl grid-cols-2 md:grid-cols-4 h-auto p-1 bg-white shadow-sm rounded-xl border">
                <TabsTrigger value="presentation" className="py-3 text-base data-[state=active]:bg-red-50 data-[state=active]:text-red-700 rounded-lg transition-all">Présentation</TabsTrigger>
                <TabsTrigger value="historique" className="py-3 text-base data-[state=active]:bg-red-50 data-[state=active]:text-red-700 rounded-lg transition-all">Historique</TabsTrigger>
                <TabsTrigger value="gouvernance" className="py-3 text-base data-[state=active]:bg-red-50 data-[state=active]:text-red-700 rounded-lg transition-all">Gouvernance</TabsTrigger>
                <TabsTrigger value="missions" className="py-3 text-base data-[state=active]:bg-red-50 data-[state=active]:text-red-700 rounded-lg transition-all">Missions</TabsTrigger>
              </TabsList>
            </div>

            {/* Onglet Présentation */}
            <TabsContent value="presentation" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="grid lg:grid-cols-2 gap-16 items-start">
                <div className="space-y-8">
                  <div>
                    <h2 className="font-serif text-4xl font-bold text-gray-900 mb-6">Une Institution d'Excellence</h2>
                    <p className="text-lg text-gray-600 leading-relaxed mb-6">
                      L’Université d’Antananarivo est le cœur battant de l'enseignement supérieur à Madagascar. Située sur la colline historique d'Ankatso, elle forme depuis plus de 60 ans les leaders qui façonnent l'avenir de la nation.
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      Régie par le Décret 565-2002, elle allie tradition académique et modernisation constante pour répondre aux défis du XXIe siècle.
                    </p>
                  </div>

                  <div className="bg-white p-8 rounded-2xl shadow-sm border border-red-100 relative overflow-hidden group hover:shadow-md transition-shadow">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <Quote className="w-24 h-24 text-red-600" />
                    </div>
                    <h4 className="font-serif text-2xl font-bold text-red-800 mb-4">Vision & Stratégie</h4>
                    <p className="text-xl text-gray-800 italic font-medium mb-4">"Penser global, agir national"</p>
                    <p className="text-gray-600">Cette devise guide chaque décision, chaque programme de recherche et chaque partenariat international de notre université.</p>
                  </div>
                </div>

                <div className="grid gap-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-none shadow-sm bg-white hover:shadow-md transition-shadow">
                      <CardContent className="p-6 flex flex-col items-center text-center">
                        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4 text-red-600">
                          <Calendar className="w-6 h-6" />
                        </div>
                        <div className="text-3xl font-bold text-gray-900 mb-1">1961</div>
                        <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">Fondation</div>
                      </CardContent>
                    </Card>
                    <Card className="border-none shadow-sm bg-white hover:shadow-md transition-shadow">
                      <CardContent className="p-6 flex flex-col items-center text-center">
                        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4 text-red-600">
                          <Building2 className="w-6 h-6" />
                        </div>
                        <div className="text-3xl font-bold text-gray-900 mb-1">7</div>
                        <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">Facultés</div>
                      </CardContent>
                    </Card>
                    <Card className="border-none shadow-sm bg-white hover:shadow-md transition-shadow">
                      <CardContent className="p-6 flex flex-col items-center text-center">
                        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4 text-red-600">
                          <Users className="w-6 h-6" />
                        </div>
                        <div className="text-3xl font-bold text-gray-900 mb-1">30k+</div>
                        <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">Étudiants</div>
                      </CardContent>
                    </Card>
                    <Card className="border-none shadow-sm bg-white hover:shadow-md transition-shadow">
                      <CardContent className="p-6 flex flex-col items-center text-center">
                        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4 text-red-600">
                          <GraduationCap className="w-6 h-6" />
                        </div>
                        <div className="text-3xl font-bold text-gray-900 mb-1">100+</div>
                        <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">Formations</div>
                      </CardContent>
                    </Card>
                  </div>
                  <img 
                    src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
                    alt="Campus Life" 
                    className="rounded-2xl shadow-lg w-full h-64 object-cover"
                  />
                </div>
              </div>
            </TabsContent>

            {/* Onglet Historique - Timeline */}
            <TabsContent value="historique" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="font-serif text-3xl font-bold text-gray-900 mb-4">Les Présidents et Recteurs</h2>
                  <p className="text-gray-600">Ils ont dirigé l'université et marqué son histoire de leur empreinte.</p>
                </div>
                
                <div className="relative border-l-2 border-red-200 ml-4 md:ml-12 space-y-12 pb-12">
                  {presidents.map((president, index) => (
                    <div key={index} className="relative pl-8 md:pl-12 group">
                      {/* Point sur la timeline */}
                      <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-4 border-red-600 group-hover:scale-125 transition-transform"></div>
                      
                      <div className="flex flex-col md:flex-row gap-6 items-start bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all">
                        <div className="shrink-0">
                          <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-gray-100 shadow-sm">
                            <img 
                              src={president.image} 
                              alt={president.nom} 
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                            <h3 className="font-bold text-xl text-gray-900">{president.nom}</h3>
                            <span className="inline-block px-3 py-1 bg-red-50 text-red-700 text-sm font-bold rounded-full mt-2 md:mt-0 w-fit">
                              {president.mandat}
                            </span>
                          </div>
                          <p className="text-gray-600 text-sm italic border-l-2 border-gray-200 pl-3 mt-2">
                            {president.decret}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Onglet Gouvernance */}
            <TabsContent value="gouvernance" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="grid md:grid-cols-2 gap-8">
                <Card className="bg-white border-none shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                  <div className="h-2 bg-red-600 w-full"></div>
                  <CardContent className="p-8">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="p-3 bg-red-50 rounded-lg text-red-600">
                        <Gavel className="w-8 h-8" />
                      </div>
                      <h3 className="font-serif text-2xl font-bold text-gray-900">Conseil d'Administration</h3>
                    </div>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      Organe délibérant suprême de l'Université, il définit la politique générale de l'établissement, vote le budget et approuve les comptes.
                    </p>
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h4 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide">Composition</h4>
                      <ul className="space-y-3 text-sm text-gray-700">
                        <li className="flex items-center gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
                          <span className="font-medium">Président : M. RAJAONERA ANDRIAMBELO Fredy</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-gray-400"></div>
                          <span>Représentants des enseignants-chercheurs</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-gray-400"></div>
                          <span>Représentants du personnel administratif (PAT)</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-gray-400"></div>
                          <span>Représentants des étudiants</span>
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-none shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                  <div className="h-2 bg-blue-600 w-full"></div>
                  <CardContent className="p-8">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="p-3 bg-blue-50 rounded-lg text-blue-600">
                        <Target className="w-8 h-8" />
                      </div>
                      <h3 className="font-serif text-2xl font-bold text-gray-900">Conseil Scientifique</h3>
                    </div>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      Garant de l'excellence académique, il donne son avis sur les programmes de formation, la recherche et le recrutement des enseignants.
                    </p>
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h4 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide">Attributions</h4>
                      <ul className="space-y-3 text-sm text-gray-700">
                        <li className="flex items-center gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                          <span>Orientation de la politique de recherche</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-gray-400"></div>
                          <span>Habilitation des offres de formation</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-gray-400"></div>
                          <span>Évaluation pédagogique et scientifique</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-gray-400"></div>
                          <span>Validation des résultats académiques</span>
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Onglet Missions */}
            <TabsContent value="missions" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-100 text-center">
                <h2 className="font-serif text-3xl font-bold mb-12 text-gray-900">Nos Missions Fondamentales</h2>
                <div className="grid md:grid-cols-3 gap-12">
                  <div className="group">
                    <div className="w-20 h-20 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-red-600 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                      <GraduationCap className="w-10 h-10" />
                    </div>
                    <h3 className="font-bold text-xl mb-4 text-gray-900">Formation</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Former des cadres compétents, intègres et responsables, capables de répondre aux besoins de développement économique et social du pays.
                    </p>
                  </div>
                  <div className="group">
                    <div className="w-20 h-20 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-blue-600 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                      <Target className="w-10 h-10" />
                    </div>
                    <h3 className="font-bold text-xl mb-4 text-gray-900">Recherche</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Promouvoir une recherche scientifique de qualité internationale, innovante et directement utile à la société malgache.
                    </p>
                  </div>
                  <div className="group">
                    <div className="w-20 h-20 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-green-600 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                      <Users className="w-10 h-10" />
                    </div>
                    <h3 className="font-bold text-xl mb-4 text-gray-900">Service à la Société</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Contribuer activement au développement culturel, scientifique et technique de Madagascar à travers l'expertise et l'innovation.
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </Layout>
  );
}
