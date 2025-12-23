import Layout from "@/components/Layout";
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Calendar, User, Tag, ChevronRight, Search, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function Actualites() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Toutes les catégories");
  const itemsPerPage = 6;

  const { data: allNews = [], isLoading } = trpc.cms.getAllNews.useQuery();

  // Filtrage par recherche et catégorie
  const filteredNews = allNews.filter((news: any) => {
    const matchesSearch = news.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         news.excerpt?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "Toutes les catégories" || 
                           news.category === selectedCategory;
    return matchesSearch && matchesCategory && news.published === "published";
  });

  // Pagination
  const totalPages = Math.ceil(filteredNews.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentNews = filteredNews.slice(startIndex, startIndex + itemsPerPage);

  // Catégories dynamiques
  const categories = [
    { name: "Toutes les catégories", count: allNews.filter((n: any) => n.published === "published").length },
    ...Array.from(new Set(allNews.filter((n: any) => n.published === "published").map((n: any) => n.category)))
      .map(cat => ({
        name: cat,
        count: allNews.filter((n: any) => n.category === cat && n.published === "published").length
      }))
  ];

  // Articles récents
  const recentPosts = allNews
    .filter((n: any) => n.published === "published")
    .sort((a: any, b: any) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 5);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("fr-FR", { 
      day: "numeric", 
      month: "long", 
      year: "numeric" 
    });
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80" 
            alt="Actualités" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        </div>
        <div className="relative z-10 container max-w-7xl mx-auto px-4">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">Actualités</h1>
          <p className="text-xl text-gray-200 max-w-2xl">
            Suivez les dernières nouvelles et événements de l'Université d'Antananarivo
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-gray-50">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column - News List */}
            <div className="lg:col-span-2 space-y-8">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input
                  type="text"
                  placeholder="Rechercher une actualité..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="pl-12 py-6 text-lg"
                />
              </div>

              {/* Loading State */}
              {isLoading && (
                <div className="text-center py-20">
                  <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
                  <p className="text-muted-foreground">Chargement des actualités...</p>
                </div>
              )}

              {/* News Grid */}
              {!isLoading && currentNews.length === 0 && (
                <Card className="p-12 text-center">
                  <p className="text-muted-foreground text-lg">
                    {searchQuery || selectedCategory !== "Toutes les catégories" 
                      ? "Aucune actualité trouvée pour votre recherche."
                      : "Aucune actualité disponible pour le moment."}
                  </p>
                </Card>
              )}

              {!isLoading && currentNews.length > 0 && (
                <div className="space-y-8">
                  {currentNews.map((news: any) => (
                    <Card key={news.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
                      <div className="grid md:grid-cols-5 gap-0">
                        <div className="md:col-span-2 relative overflow-hidden h-64 md:h-auto">
                          <img
                            src={news.image || "https://images.unsplash.com/photo-1504711434969-e33886168f5c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"}
                            alt={news.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                            {news.category}
                          </Badge>
                        </div>
                        <CardContent className="md:col-span-3 p-6 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                              <div className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                <span>{formatDate(news.publishedAt)}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <User className="h-4 w-4" />
                                <span>{news.author || "Service Communication"}</span>
                              </div>
                            </div>
                            <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                              {news.title}
                            </h3>
                            <p className="text-muted-foreground mb-4 line-clamp-3">
                              {news.excerpt}
                            </p>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex flex-wrap gap-2">
                              {news.tags && news.tags.split(",").slice(0, 3).map((tag: string, idx: number) => (
                                <Badge key={idx} variant="outline" className="text-xs">
                                  {tag.trim()}
                                </Badge>
                              ))}
                            </div>
                            <Button variant="ghost" className="group/btn">
                              Lire plus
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

              {/* Recent Posts */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Articles récents
                  </h3>
                  <Separator className="mb-4" />
                  <div className="space-y-4">
                    {recentPosts.map((post: any) => (
                      <div key={post.id} className="group cursor-pointer">
                        <p className="font-medium group-hover:text-primary transition-colors line-clamp-2 mb-1">
                          {post.title}
                        </p>
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {formatDate(post.publishedAt)}
                        </p>
                        {post !== recentPosts[recentPosts.length - 1] && (
                          <Separator className="mt-4" />
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Newsletter CTA */}
              <Card className="bg-primary text-primary-foreground">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3">Restez informé</h3>
                  <p className="mb-4 text-sm opacity-90">
                    Recevez les dernières actualités de l'université directement dans votre boîte mail.
                  </p>
                  <Button variant="secondary" className="w-full">
                    S'abonner à la newsletter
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
