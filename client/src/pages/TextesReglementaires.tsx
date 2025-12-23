import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { FileText, Download, ExternalLink, Scale, BookOpen, Gavel, Search, Filter } from "lucide-react";
import { useState } from "react";

export default function TextesReglementaires() {
  const [searchQuery, setSearchQuery] = useState("");

  const documents = [
    {
      id: "autonomie",
      category: "Autonomie des Universités",
      icon: <Scale className="h-5 w-5" />,
      items: [
        {
          title: "Loi n° 2021-028 sur l'autonomie des Universités",
          description: "Portant sur le régime de l'autonomie des Universités et des Établissements Publics d'Enseignement Supérieur et de Recherche Scientifique (UEPSRS).",
          date: "17 Décembre 2021",
          type: "Loi",
          link: "#"
        },
        {
          title: "Décision n°03-HCC/D3",
          description: "Décision de la Haute Cour Constitutionnelle du 9 février 2022 concernant la loi n°2021-028.",
          date: "09 Février 2022",
          type: "Décision HCC",
          link: "#"
        },
        {
          title: "Proposition de loi n° 007-2020/PL",
          description: "Proposition initiale fixant le régime de l'autonomie des Universités.",
          date: "09 Décembre 2020",
          type: "Proposition de Loi",
          link: "#"
        },
        {
          title: "Lettre de rejet des Présidents d'Université",
          description: "Lettre officielle envoyée par les six Présidents des Universités concernant la Loi.",
          date: "2021",
          type: "Correspondance",
          link: "#"
        },
        {
          title: "Note d'information aux Doyens et Directeurs",
          description: "Note explicative sur la proposition de loi n° 007-2020/PL.",
          date: "2020",
          type: "Note de Service",
          link: "#"
        }
      ]
    },
    {
      id: "fondamentaux",
      category: "Textes Fondamentaux",
      icon: <Gavel className="h-5 w-5" />,
      items: [
        {
          title: "Constitution de la IVème République",
          description: "Dispositions relatives à l'enseignement supérieur et à la liberté académique (Article 95).",
          date: "2010",
          type: "Constitution",
          link: "#"
        },
        {
          title: "Loi n° 95-004",
          description: "Relative au fonctionnement et à l'organisation de l'Enseignement Supérieur.",
          date: "1995",
          type: "Loi",
          link: "#"
        }
      ]
    },
    {
      id: "lmd",
      category: "Système LMD",
      icon: <BookOpen className="h-5 w-5" />,
      items: [
        {
          title: "Décret n° 2014-007",
          description: "Fixant les principes généraux de l'organisation des enseignements dans le système LMD.",
          date: "2014",
          type: "Décret",
          link: "#"
        },
        {
          title: "Arrêté n° 18.254/2014",
          description: "Portant habilitation de l'offre de formation des établissements d'enseignement supérieur.",
          date: "2014",
          type: "Arrêté",
          link: "#"
        }
      ]
    }
  ];

  // Filter documents based on search query
  const filteredDocuments = documents.map(section => ({
    ...section,
    items: section.items.filter(item => 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.type.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(section => section.items.length > 0);

  return (
    <Layout>
      {/* Hero Section with Search */}
      <section className="bg-red-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1505664194779-8beaceb93744?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-10"></div>
        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">Textes Réglementaires</h1>
            <p className="text-xl text-red-100 mb-8">
              Accédez facilement à l'ensemble des textes officiels régissant l'Université d'Antananarivo.
            </p>
            
            <div className="relative max-w-xl mx-auto">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <Input 
                type="text" 
                placeholder="Rechercher un texte, une loi, un décret..." 
                className="pl-10 py-6 text-lg bg-white text-gray-900 border-none shadow-xl rounded-full focus-visible:ring-2 focus-visible:ring-red-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 bg-gray-50 min-h-screen">
        <div className="container">
          
          {searchQuery ? (
            // Search Results View
            <div className="space-y-8">
              <div className="flex items-center gap-2 mb-6">
                <Filter className="h-5 w-5 text-red-700" />
                <h2 className="text-xl font-bold text-gray-900">Résultats de recherche pour "{searchQuery}"</h2>
              </div>
              
              {filteredDocuments.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-6">
                  {filteredDocuments.flatMap(section => section.items).map((doc, index) => (
                    <DocumentCard key={index} doc={doc} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-white rounded-lg shadow-sm">
                  <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg">Aucun document ne correspond à votre recherche.</p>
                  <Button variant="link" onClick={() => setSearchQuery("")} className="text-red-700">
                    Voir tous les documents
                  </Button>
                </div>
              )}
            </div>
          ) : (
            // Tabs View
            <Tabs defaultValue="autonomie" className="w-full">
              <div className="flex justify-center mb-8 overflow-x-auto pb-2">
                <TabsList className="bg-white p-1 shadow-sm border border-gray-200 rounded-full h-auto inline-flex">
                  {documents.map((section) => (
                    <TabsTrigger 
                      key={section.id} 
                      value={section.id}
                      className="rounded-full px-6 py-3 text-sm font-medium data-[state=active]:bg-red-700 data-[state=active]:text-white transition-all flex items-center gap-2"
                    >
                      {section.icon}
                      {section.category}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              {documents.map((section) => (
                <TabsContent key={section.id} value={section.id} className="mt-0 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="grid md:grid-cols-2 gap-6">
                    {section.items.map((doc, index) => (
                      <DocumentCard key={index} doc={doc} />
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          )}

        </div>
      </section>
    </Layout>
  );
}

function DocumentCard({ doc }: { doc: any }) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 border-l-4 border-l-transparent hover:border-l-red-700 overflow-hidden">
      <CardContent className="p-6">
        <div className="flex justify-between items-start gap-4 mb-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="secondary" className="bg-red-50 text-red-700 hover:bg-red-100 border-none">
                {doc.type}
              </Badge>
              <span className="text-xs text-gray-500 flex items-center gap-1">
                <CalendarIcon className="h-3 w-3" /> {doc.date}
              </span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 leading-tight group-hover:text-red-700 transition-colors">
              {doc.title}
            </h3>
          </div>
          <div className="bg-gray-50 p-2 rounded-lg group-hover:bg-red-50 transition-colors">
            <FileText className="h-6 w-6 text-gray-400 group-hover:text-red-600 transition-colors" />
          </div>
        </div>
        
        <p className="text-sm text-gray-600 mb-6 line-clamp-2">
          {doc.description}
        </p>
        
        <div className="flex gap-3 pt-4 border-t border-gray-100">
          <Button className="flex-1 bg-white text-gray-700 border border-gray-200 hover:bg-red-50 hover:text-red-700 hover:border-red-200 shadow-sm">
            <Download className="h-4 w-4 mr-2" />
            Télécharger
          </Button>
          <Button variant="ghost" size="icon" className="text-gray-400 hover:text-red-700 hover:bg-red-50">
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function CalendarIcon(props: React.SVGProps<SVGSVGElement>) {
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
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
      <line x1="16" x2="16" y1="2" y2="6" />
      <line x1="8" x2="8" y1="2" y2="6" />
      <line x1="3" x2="21" y1="10" y2="10" />
    </svg>
  );
}
