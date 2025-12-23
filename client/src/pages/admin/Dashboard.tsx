import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Calendar, Building2, GraduationCap, TrendingUp } from "lucide-react";

export default function Dashboard() {
  const { data: newsList = [] } = trpc.admin.news.getAll.useQuery();
  const { data: eventsList = [] } = trpc.admin.events.getAll.useQuery();
  const { data: establishmentsList = [] } = trpc.admin.establishments.getAll.useQuery();
  const { data: formationsList = [] } = trpc.admin.formations.getAll.useQuery();

  const stats = [
    {
      title: "Actualités",
      value: newsList.length,
      published: newsList.filter((n) => n.published === "published").length,
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Événements",
      value: eventsList.length,
      published: eventsList.filter((e) => e.published === "published").length,
      icon: Calendar,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Établissements",
      value: establishmentsList.length,
      published: establishmentsList.filter((e) => e.published === "published").length,
      icon: Building2,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "Formations",
      value: formationsList.length,
      published: formationsList.filter((f) => f.published === "published").length,
      icon: GraduationCap,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Tableau de bord</h2>
        <p className="text-muted-foreground">
          Vue d'ensemble de votre contenu
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                {stat.published} publié{stat.published > 1 ? "s" : ""} • {stat.value - stat.published} brouillon{stat.value - stat.published > 1 ? "s" : ""}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Dernières actualités
            </CardTitle>
            <CardDescription>
              Les 5 dernières actualités ajoutées
            </CardDescription>
          </CardHeader>
          <CardContent>
            {newsList.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                Aucune actualité pour le moment
              </p>
            ) : (
              <div className="space-y-3">
                {newsList.slice(0, 5).map((news) => (
                  <div
                    key={news.id}
                    className="flex items-start justify-between border-b pb-3 last:border-0"
                  >
                    <div className="flex-1">
                      <p className="text-sm font-medium line-clamp-1">
                        {news.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {news.category}
                      </p>
                    </div>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        news.published === "published"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {news.published === "published" ? "Publié" : "Brouillon"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Événements à venir
            </CardTitle>
            <CardDescription>
              Les 5 prochains événements
            </CardDescription>
          </CardHeader>
          <CardContent>
            {eventsList.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                Aucun événement pour le moment
              </p>
            ) : (
              <div className="space-y-3">
                {eventsList.slice(0, 5).map((event) => (
                  <div
                    key={event.id}
                    className="flex items-start justify-between border-b pb-3 last:border-0"
                  >
                    <div className="flex-1">
                      <p className="text-sm font-medium line-clamp-1">
                        {event.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(event.startDate).toLocaleDateString("fr-FR")}
                      </p>
                    </div>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        event.published === "published"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {event.published === "published" ? "Publié" : "Brouillon"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Actions rapides
          </CardTitle>
          <CardDescription>
            Accédez rapidement aux fonctionnalités principales
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            <a
              href="/admin/news"
              className="flex items-center gap-3 p-4 rounded-lg border hover:bg-accent transition-colors"
            >
              <FileText className="h-5 w-5 text-blue-600" />
              <div>
                <p className="font-medium text-sm">Gérer les actualités</p>
                <p className="text-xs text-muted-foreground">
                  Créer et modifier
                </p>
              </div>
            </a>
            <a
              href="/admin/events"
              className="flex items-center gap-3 p-4 rounded-lg border hover:bg-accent transition-colors"
            >
              <Calendar className="h-5 w-5 text-green-600" />
              <div>
                <p className="font-medium text-sm">Gérer les événements</p>
                <p className="text-xs text-muted-foreground">
                  Planifier et publier
                </p>
              </div>
            </a>
            <a
              href="/admin/establishments"
              className="flex items-center gap-3 p-4 rounded-lg border hover:bg-accent transition-colors"
            >
              <Building2 className="h-5 w-5 text-purple-600" />
              <div>
                <p className="font-medium text-sm">Gérer les établissements</p>
                <p className="text-xs text-muted-foreground">
                  Facultés et écoles
                </p>
              </div>
            </a>
            <a
              href="/admin/formations"
              className="flex items-center gap-3 p-4 rounded-lg border hover:bg-accent transition-colors"
            >
              <GraduationCap className="h-5 w-5 text-orange-600" />
              <div>
                <p className="font-medium text-sm">Gérer les formations</p>
                <p className="text-xs text-muted-foreground">
                  Programmes et cursus
                </p>
              </div>
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
