import Layout from "@/components/Layout";
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Calendar, MapPin, Clock, Users, Search, Tag, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function Evenements() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tous les événements");
  const itemsPerPage = 6;

  const { data: allEvents = [], isLoading } = trpc.cms.getAllEvents.useQuery();

  // Filtrage par recherche et catégorie
  const filteredEvents = allEvents.filter((event: any) => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "Tous les événements" || 
                           event.category === selectedCategory;
    return matchesSearch && matchesCategory && event.published === "published";
  });

  // Séparer les événements à venir et passés
  const now = new Date();
  const upcomingEvents = filteredEvents.filter((e: any) => new Date(e.startDate) >= now);
  const pastEvents = filteredEvents.filter((e: any) => new Date(e.startDate) < now);

  // Pagination
  const totalPages = Math.ceil(filteredEvents.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentEvents = filteredEvents.slice(startIndex, startIndex + itemsPerPage);

  // Catégories dynamiques
  const categories = [
    { name: "Tous les événements", count: allEvents.filter((e: any) => e.published === "published").length },
    ...Array.from(new Set(allEvents.filter((e: any) => e.published === "published").map((e: any) => e.category)))
      .map(cat => ({
        name: cat,
        count: allEvents.filter((e: any) => e.category === cat && e.published === "published").length
      }))
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("fr-FR", { 
      day: "numeric", 
      month: "long", 
      year: "numeric" 
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString("fr-FR", { 
      hour: "2-digit", 
      minute: "2-digit" 
    });
  };

  const isUpcoming = (dateString: string) => {
    return new Date(dateString) >= now;
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80" 
            alt="Événements" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        </div>
        <div className="relative z-10 container max-w-7xl mx-auto px-4">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">Événements</h1>
          <p className="text-xl text-gray-200 max-w-2xl">
            Découvrez les événements, conférences et activités organisés par l'université
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-gray-50">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column - Events List */}
            <div className="lg:col-span-2 space-y-8">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input
                  type="text"
                  placeholder="Rechercher un événement..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="pl-12 py-6 text-lg"
                />
              </div>

              {/* Stats */}
              {!isLoading && (
                <div className="grid grid-cols-2 gap-4">
                  <Card>
                    <CardContent className="p-6 text-center">
                      <p className="text-3xl font-bold text-primary mb-2">{upcomingEvents.length}</p>
                      <p className="text-sm text-muted-foreground">Événements à venir</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-6 text-center">
                      <p className="text-3xl font-bold text-muted-foreground mb-2">{pastEvents.length}</p>
                      <p className="text-sm text-muted-foreground">Événements passés</p>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Loading State */}
              {isLoading && (
                <div className="text-center py-20">
                  <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
                  <p className="text-muted-foreground">Chargement des événements...</p>
                </div>
              )}

              {/* Events Grid */}
              {!isLoading && currentEvents.length === 0 && (
                <Card className="p-12 text-center">
                  <p className="text-muted-foreground text-lg">
                    {searchQuery || selectedCategory !== "Tous les événements" 
                      ? "Aucun événement trouvé pour votre recherche."
                      : "Aucun événement disponible pour le moment."}
                  </p>
                </Card>
              )}

              {!isLoading && currentEvents.length > 0 && (
                <div className="space-y-6">
                  {currentEvents.map((event: any) => (
                    <Card 
                      key={event.id} 
                      className={`overflow-hidden hover:shadow-xl transition-all duration-300 group ${
                        isUpcoming(event.startDate) ? "border-l-4 border-l-primary" : ""
                      }`}
                    >
                      <div className="grid md:grid-cols-5 gap-0">
                        <div className="md:col-span-2 relative overflow-hidden h-64 md:h-auto">
                          <img
                            src={event.image || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"}
                            alt={event.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          {isUpcoming(event.startDate) && (
                            <Badge className="absolute top-4 left-4 bg-green-600 text-white">
                              À venir
                            </Badge>
                          )}
                          <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
                            {event.category}
                          </Badge>
                        </div>
                        <CardContent className="md:col-span-3 p-6 flex flex-col justify-between">
                          <div>
                            <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                              {event.title}
                            </h3>
                            <div className="space-y-2 mb-4">
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Calendar className="h-4 w-4" />
                                <span>
                                  {formatDate(event.startDate)}
                                  {event.endDate && event.endDate !== event.startDate && 
                                    ` - ${formatDate(event.endDate)}`
                                  }
                                </span>
                              </div>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Clock className="h-4 w-4" />
                                <span>{formatTime(event.startDate)}</span>
                              </div>
                              {event.location && (
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <MapPin className="h-4 w-4" />
                                  <span>{event.location}</span>
                                </div>
                              )}
                            </div>
                            <p className="text-muted-foreground mb-4 line-clamp-2">
                              {event.description}
                            </p>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex flex-wrap gap-2">
                              {event.tags && event.tags.split(",").slice(0, 3).map((tag: string, idx: number) => (
                                <Badge key={idx} variant="outline" className="text-xs">
                                  {tag.trim()}
                                </Badge>
                              ))}
                            </div>
                            <Button variant="ghost" className="group/btn">
                              En savoir plus
                              <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                            </Button>
                          </div>
                        </CardContent>
                      </div>
                    </Card>
                  ))}
                </div>
              )}

              {/* Pagination */}
              {!isLoading && totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-12">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                  >
                    Précédent
                  </Button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "outline"}
                      onClick={() => setCurrentPage(page)}
                      className="min-w-[40px]"
                    >
                      {page}
                    </Button>
                  ))}
                  <Button
                    variant="outline"
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                  >
                    Suivant
                  </Button>
                </div>
              )}
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-8">
              {/* Categories */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Tag className="h-5 w-5" />
                    Catégories
                  </h3>
                  <Separator className="mb-4" />
                  <div className="space-y-2">
                    {categories.map((cat, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setSelectedCategory(cat.name);
                          setCurrentPage(1);
                        }}
                        className={`w-full text-left px-4 py-2 rounded-lg transition-colors flex items-center justify-between group ${
                          selectedCategory === cat.name
                            ? "bg-primary text-primary-foreground"
                            : "hover:bg-muted"
                        }`}
                      >
                        <span>{cat.name}</span>
                        <Badge variant={selectedCategory === cat.name ? "secondary" : "outline"}>
                          {cat.count}
                        </Badge>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Upcoming Events */}
              {upcomingEvents.length > 0 && (
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <Calendar className="h-5 w-5" />
                      Prochains événements
                    </h3>
                    <Separator className="mb-4" />
                    <div className="space-y-4">
                      {upcomingEvents.slice(0, 5).map((event: any) => (
                        <div key={event.id} className="group cursor-pointer">
                          <p className="font-medium group-hover:text-primary transition-colors line-clamp-2 mb-1">
                            {event.title}
                          </p>
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {formatDate(event.startDate)}
                          </p>
                          {event !== upcomingEvents.slice(0, 5)[upcomingEvents.slice(0, 5).length - 1] && (
                            <Separator className="mt-4" />
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* CTA */}
              <Card className="bg-primary text-primary-foreground">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3">Organisez un événement</h3>
                  <p className="mb-4 text-sm opacity-90">
                    Vous souhaitez organiser un événement à l'université ? Contactez-nous pour plus d'informations.
                  </p>
                  <Button variant="secondary" className="w-full">
                    Nous contacter
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
