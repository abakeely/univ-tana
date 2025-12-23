import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, BookOpen, Users, Trophy, Globe, Calendar, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import PartnersSlider from "@/components/PartnersSlider";
import EstablishmentsGrid from "@/components/EstablishmentsGrid";
import MediaSection from "@/components/MediaSection";

export default function Home() {
  const stats = [
    { number: "30k+", label: "Étudiants", icon: <Users className="h-6 w-6" /> },
    { number: "10+", label: "Facultés & Écoles", icon: <BookOpen className="h-6 w-6" /> },
    { number: "90%", label: "Taux d'insertion", icon: <Trophy className="h-6 w-6" /> },
    { number: "50+", label: "Partenaires", icon: <Globe className="h-6 w-6" /> },
  ];

  // Récupérer les actualités depuis la base de données
  const { data: allNews = [] } = trpc.cms.getAllNews.useQuery();
  const news = allNews
    .filter((n: any) => n.published === "published")
    .sort((a: any, b: any) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 6)
    .map((n: any) => ({
      category: n.category,
      date: new Date(n.publishedAt).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" }),
      title: n.title,
      image: n.image || "/images/building1.jpg"
    }));

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/home/hero-bg.jpg" 
            alt="Campus Université d'Antananarivo" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        </div>
        
        <div className="container relative z-10">
          <div className="max-w-2xl animate-in fade-in slide-in-from-left duration-1000">
            <span className="text-white font-bold tracking-wider uppercase mb-4 block">Bienvenue à l'Université d'Antananarivo</span>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Libérer le Potentiel <br />
              <span className="text-red-500">Cultiver <span className="text-green-400">l'Excellence</span></span>
            </h1>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              "Penser global, agir national". Rejoignez la plus prestigieuse institution de Madagascar pour bâtir votre avenir.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-red-700 hover:bg-red-800 text-white px-8 py-6 text-lg">
                Nos Programmes
              </Button>
              <Button size="lg" variant="outline" className="border-green-400 text-green-400 hover:bg-green-400 hover:text-white px-8 py-6 text-lg">
                Visite Virtuelle
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-2">
            <div className="w-1 h-2 bg-white rounded-full" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gradient-to-r from-red-900 via-red-800 to-red-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="container relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group hover:-translate-y-1 transition-transform duration-300">
                <div className="mb-4 flex justify-center text-yellow-300 group-hover:text-green-300 transition-colors">
                  {stat.icon}
                </div>
                <div className="text-4xl md:text-5xl font-bold mb-2 font-serif">{stat.number}</div>
                <div className="text-red-200 text-sm uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
            <div className="relative">
              <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl group">
                <img 
                  src="/images/home/campus-about.jpg" 
                  alt="Bâtiment Rectorat" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-xl shadow-xl max-w-xs hidden md:block">
                <p className="font-serif text-xl italic text-gray-800">
                  "Depuis 1961, nous formons l'élite intellectuelle de la nation."
                </p>
              </div>
            </div>
            
            <div className="space-y-8">
              <span className="text-green-600 font-bold tracking-wider uppercase">À Propos de Nous</span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                Une Tradition d'Excellence et d'Innovation
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                L'Université d'Antananarivo est le cœur battant de l'enseignement supérieur à Madagascar. 
                Avec ses 7 facultés et ses nombreuses écoles spécialisées, nous offrons un environnement 
                d'apprentissage stimulant où la tradition académique rencontre l'innovation moderne.
              </p>
              
              <div className="space-y-4">
                {[
                  "Enseignement de qualité reconnu internationalement",
                  "Laboratoires de recherche de pointe",
                  "Partenariats avec le secteur privé"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="h-2 w-2 bg-yellow-500 rounded-full" />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <Button variant="link" className="text-red-700 p-0 h-auto font-bold text-lg group">
                Découvrir notre histoire <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>

          {/* Establishments Grid */}
          <div className="mt-24">
            <div className="text-center mb-12">
              <span className="text-red-600 font-bold tracking-wider uppercase text-sm">Nos Établissements</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mt-2">
                Facultés & Grandes Écoles
              </h2>
              <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                Découvrez nos 8 grands établissements de formation et de recherche, couvrant tous les domaines du savoir.
              </p>
            </div>
            <EstablishmentsGrid />
          </div>
        </div>
      </section>

      {/* Campus Life Preview */}
      <section className="py-24 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80" 
            alt="Background" 
            className="w-full h-full object-cover grayscale"
          />
        </div>
        
        <div className="container relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <span className="text-red-500 font-bold tracking-wider uppercase mb-4 block">Vie au Campus</span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
                Plus qu'un lieu d'étude,<br />un lieu de vie
              </h2>
            </div>
            <div className="flex items-end">
              <p className="text-red-100 text-lg max-w-md">
                Vivez une expérience universitaire inoubliable. Au-delà des études, découvrez une communauté vibrante, des activités culturelles et sportives.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="group relative overflow-hidden rounded-lg aspect-[4/5] cursor-pointer">
              <img 
                src="/images/home/students-about.jpg" 
                alt="Vie Étudiante" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <h3 className="text-2xl font-bold mb-2 flex items-center">
                  Vie Étudiante <ArrowRight className="ml-2 h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-lg aspect-[4/5] cursor-pointer md:mt-12">
              <img 
                src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" 
                alt="Arts & Culture" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <h3 className="text-2xl font-bold mb-2 flex items-center">
                  Art & Culture <ArrowRight className="ml-2 h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-lg aspect-[4/5] cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" 
                alt="Sports" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <h3 className="text-2xl font-bold mb-2 flex items-center">
                  Sports <ArrowRight className="ml-2 h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Slider Section */}
      <section className="py-16 relative overflow-hidden border-b border-gray-100">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/partners-bg.jpg" 
            alt="Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/95 via-blue-800/90 to-teal-900/95" />
        </div>
        
        <div className="container relative z-10">
          <div className="text-center mb-10">
            <span className="text-yellow-400 font-bold tracking-wider uppercase text-sm">Collaborations</span>
            <h2 className="font-serif text-3xl font-bold text-white mt-2">Nos Partenaires Internationaux</h2>
            <p className="text-gray-200 max-w-2xl mx-auto mt-4">
              Une université ouverte sur le monde, développant des partenariats stratégiques pour la mobilité et la recherche.
            </p>
          </div>
          <PartnersSlider showTitle={false} />
        </div>
      </section>

      {/* Media Section */}
      <MediaSection />

      {/* News Section */}
      <section className="py-24 bg-gray-50">
        <div className="container">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-red-600 font-bold tracking-wider uppercase">Actualités</span>
              <h2 className="font-serif text-4xl font-bold text-gray-900 mt-2">Dernières Nouvelles</h2>
            </div>
            <Link href="/actualites">
              <Button variant="outline" className="hidden md:flex">
                Voir toutes les actualités
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {news.map((item, index) => (
              <Card key={index} className="group cursor-pointer border-none shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-red-700 uppercase tracking-wide">
                    {item.category}
                  </div>
                </div>
                <CardContent className="p-6 bg-white">
                  <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
                    <Calendar className="h-4 w-4" />
                    {item.date}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-gray-900 mb-3 group-hover:text-red-700 transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <div className="flex items-center text-red-600 font-medium text-sm mt-4 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                    Lire la suite <ChevronRight className="h-4 w-4 ml-1" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
