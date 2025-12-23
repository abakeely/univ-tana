import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, BookOpen, GraduationCap, Briefcase, ArrowRight, Lightbulb } from "lucide-react";

export default function Orientation() {
  const filieres = {
    serieA: [
      {
        etablissement: "Faculté de Droit, d'Économie, de Gestion et de Sociologie",
        mention: "Droit",
        parcours: ["Droit Privé", "Droit Public", "Science Politique"],
        metiers: "Avocat, Magistrat, Juriste d'entreprise, Notaire"
      },
      {
        etablissement: "Faculté de Droit, d'Économie, de Gestion et de Sociologie",
        mention: "Sociologie",
        parcours: ["Sociologie", "Travail Social"],
        metiers: "Sociologue, Assistant social, Chargé d'études"
      },
      {
        etablissement: "Faculté des Lettres et Sciences Humaines",
        mention: "Études Françaises et Francophones",
        parcours: ["Littérature", "Linguistique", "Didactique"],
        metiers: "Enseignant, Journaliste, Éditeur, Traducteur"
      },
      {
        etablissement: "Faculté des Lettres et Sciences Humaines",
        mention: "Histoire",
        parcours: ["Histoire", "Archéologie", "Muséologie"],
        metiers: "Historien, Archéologue, Conservateur de musée"
      }
    ],
    serieC: [
      {
        etablissement: "École Supérieure Polytechnique d'Antananarivo (ESPA)",
        mention: "Génie Civil",
        parcours: ["Bâtiment", "Travaux Publics", "Hydraulique"],
        metiers: "Ingénieur BTP, Chef de chantier, Urbaniste"
      },
      {
        etablissement: "Faculté des Sciences",
        mention: "Mathématiques et Informatique",
        parcours: ["Mathématiques Appliquées", "Informatique"],
        metiers: "Data Scientist, Développeur, Actuaire, Enseignant-Chercheur"
      },
      {
        etablissement: "Faculté des Sciences",
        mention: "Physique",
        parcours: ["Physique Énergétique", "Électronique"],
        metiers: "Ingénieur Énergie, Chercheur, Technicien supérieur"
      }
    ],
    serieD: [
      {
        etablissement: "Faculté de Médecine",
        mention: "Médecine Humaine",
        parcours: ["Médecine Générale"],
        metiers: "Médecin Généraliste, Spécialiste (après internat)"
      },
      {
        etablissement: "École Supérieure des Sciences Agronomiques (ESSA)",
        mention: "Agronomie",
        parcours: ["Agriculture", "Élevage", "Foresterie"],
        metiers: "Ingénieur Agronome, Gestionnaire de projet rural"
      },
      {
        etablissement: "Faculté des Sciences",
        mention: "Sciences de la Vie et de l'Environnement",
        parcours: ["Biologie", "Écologie", "Biochimie"],
        metiers: "Biologiste, Écologue, Responsable environnement"
      }
    ],
    technique: [
      {
        etablissement: "Institut Supérieur de Technologie (IST)",
        mention: "Génie Industriel",
        parcours: ["Maintenance", "Production"],
        metiers: "Responsable maintenance, Chef d'équipe production"
      },
      {
        etablissement: "École Supérieure Polytechnique d'Antananarivo (ESPA)",
        mention: "Génie Électrique",
        parcours: ["Électronique", "Automatisme"],
        metiers: "Ingénieur électricien, Automaticien"
      }
    ]
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-blue-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-20"></div>
        <div className="container relative z-10 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">Orientation Scolaire et Professionnelle</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Trouvez la voie qui correspond à vos ambitions. Découvrez les filières accessibles selon votre série du Baccalauréat.
          </p>
        </div>
      </section>

      {/* Module de Recherche Rapide */}
      <section className="py-12 -mt-10 relative z-20">
        <div className="container">
          <Card className="shadow-xl border-none bg-white/95 backdrop-blur">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-4 gap-4 items-end">
                <div className="md:col-span-3 space-y-4">
                  <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-yellow-500" />
                    Bénéficiez du module d'Orientation
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-600">S'informer pour apprendre</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Choisir une formation" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="droit">Droit</SelectItem>
                          <SelectItem value="medecine">Médecine</SelectItem>
                          <SelectItem value="informatique">Informatique</SelectItem>
                          <SelectItem value="agronomie">Agronomie</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-600">Se spécialiser</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Choisir un métier" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="avocat">Avocat</SelectItem>
                          <SelectItem value="medecin">Médecin</SelectItem>
                          <SelectItem value="developpeur">Développeur</SelectItem>
                          <SelectItem value="ingenieur">Ingénieur</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                <Button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold h-12">
                  Rechercher
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contenu Principal par Onglets */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-gray-900 mb-4">Parcours par Série du Bac</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Sélectionnez votre série pour afficher les établissements et mentions qui vous sont ouverts.
            </p>
          </div>

          <Tabs defaultValue="serieA" className="space-y-8">
            <div className="flex justify-center">
              <TabsList className="grid w-full max-w-3xl grid-cols-2 md:grid-cols-4 h-auto p-1 bg-white shadow-sm rounded-xl border">
                <TabsTrigger value="serieA" className="py-3 text-base data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700 rounded-lg transition-all">Série A</TabsTrigger>
                <TabsTrigger value="serieC" className="py-3 text-base data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700 rounded-lg transition-all">Série C</TabsTrigger>
                <TabsTrigger value="serieD" className="py-3 text-base data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700 rounded-lg transition-all">Série D</TabsTrigger>
                <TabsTrigger value="technique" className="py-3 text-base data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700 rounded-lg transition-all">Technique</TabsTrigger>
              </TabsList>
            </div>

            {Object.entries(filieres).map(([key, items]) => (
              <TabsContent key={key} value={key} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="grid gap-6">
                  {items.map((item, index) => (
                    <Card key={index} className="border-none shadow-sm hover:shadow-md transition-all overflow-hidden group">
                      <div className="flex flex-col md:flex-row">
                        <div className="bg-blue-600 w-full md:w-2 group-hover:w-4 transition-all duration-300"></div>
                        <CardContent className="p-6 flex-1">
                          <div className="grid md:grid-cols-12 gap-6 items-center">
                            <div className="md:col-span-4">
                              <div className="flex items-center gap-3 mb-2">
                                <Building2 className="w-5 h-5 text-blue-600" />
                                <h3 className="font-bold text-gray-900">{item.etablissement}</h3>
                              </div>
                              <div className="flex items-center gap-3 text-blue-700 font-medium">
                                <GraduationCap className="w-5 h-5" />
                                <span>Mention : {item.mention}</span>
                              </div>
                            </div>
                            
                            <div className="md:col-span-4 border-l border-gray-100 pl-0 md:pl-6">
                              <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-2 flex items-center gap-2">
                                <BookOpen className="w-4 h-4" /> Parcours
                              </h4>
                              <div className="flex flex-wrap gap-2">
                                {item.parcours.map((p, i) => (
                                  <span key={i} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                                    {p}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="md:col-span-4 border-l border-gray-100 pl-0 md:pl-6">
                              <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-2 flex items-center gap-2">
                                <Briefcase className="w-4 h-4" /> Débouchés
                              </h4>
                              <p className="text-sm text-gray-600 leading-relaxed">
                                {item.metiers}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                        <div className="bg-gray-50 p-4 flex items-center justify-center md:w-24 border-l border-gray-100">
                          <Button variant="ghost" size="icon" className="rounded-full hover:bg-blue-100 hover:text-blue-700">
                            <ArrowRight className="w-6 h-6" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Section Appel à l'action */}
      <section className="py-20 bg-white">
        <div className="container text-center">
          <h2 className="font-serif text-3xl font-bold text-gray-900 mb-6">Besoin d'un accompagnement personnalisé ?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Nos conseillers d'orientation sont à votre disposition pour vous aider à construire votre projet professionnel.
          </p>
          <div className="flex justify-center gap-4">
            <Button className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-6 text-lg rounded-full">
              Prendre rendez-vous
            </Button>
            <Button variant="outline" className="border-blue-900 text-blue-900 hover:bg-blue-50 px-8 py-6 text-lg rounded-full">
              Télécharger le guide PDF
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}

function Building2(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
      <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
      <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
      <path d="M10 6h4" />
      <path d="M10 10h4" />
      <path d="M10 14h4" />
      <path d="M10 18h4" />
    </svg>
  )
}
