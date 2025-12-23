import { useAuth } from "@/hooks/useAuth";
import { Redirect, Route, Switch, useLocation } from "wouter";
import AdminLayout from "@/components/admin/AdminLayout";
import Dashboard from "./admin/Dashboard";
import NewsManager from "@/components/admin/NewsManager";
import EventsManager from "@/components/admin/EventsManager";
import EstablishmentsManager from "@/components/admin/EstablishmentsManager";
import FormationsManager from "@/components/admin/FormationsManager";

export default function Admin() {
  const { user, isLoading } = useAuth();
  const [location] = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Redirect to="/login" />;
  }

  if (user.role !== "admin") {
    return <Redirect to="/" />;
  }

  return (
    <AdminLayout>
      <Switch>
        <Route path="/admin" component={Dashboard} />
        <Route path="/admin/news" component={NewsManager} />
        <Route path="/admin/events" component={EventsManager} />
        <Route path="/admin/establishments" component={EstablishmentsManager} />
        <Route path="/admin/formations" component={FormationsManager} />
        <Route>
          <Redirect to="/admin" />
        </Route>
      </Switch>
    </AdminLayout>
  );
}
