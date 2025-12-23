import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Universite from "./pages/Universite";
import Organigramme from "./pages/Organigramme";
import Formations from "@/pages/Formations";
import FormationDetail from "@/pages/FormationDetail";
import Recherche from "./pages/Recherche";
import Campus from "./pages/Campus";
import Actualites from "./pages/Actualites";
import Evenements from "./pages/Evenements";
import Contacts from "./pages/Contacts";
import Admin from "./pages/Admin";
import Login from "./pages/Login";
import Relations from "@/pages/Relations";
import TextesReglementaires from "@/pages/TextesReglementaires";
import Organisation from "./pages/Organisation";
import Scolarite from "./pages/Scolarite";
import Bibliotheque from "./pages/Bibliotheque";
import Bourses from "./pages/Bourses";
import RechercheDetails from "./pages/RechercheDetails";
import Orientation from "./pages/Orientation";
import FormationContent from "./pages/admin/FormationContent";
import ContentManagement from "./pages/admin/ContentManagement";
function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/universite" component={Universite} />
      <Route path="/universite/organigramme" component={Organigramme} />
      <Route path="/formations" component={Formations} />
      <Route path="/formations/:id" component={FormationDetail} />
      <Route path="/recherche" component={Recherche} />
      <Route path="/campus" component={Campus} />
      <Route path="/actualites" component={Actualites} />
      <Route path="/evenements" component={Evenements} />
      <Route path="/contacts" component={Contacts} />
      <Route path="/login" component={Login} />
      <Route path="/admin" component={Admin} />
      <Route path="/admin/:page" component={Admin} />
      <Route path="/admin/content" component={ContentManagement} />
      <Route path="/admin/formations/:id/content" component={FormationContent} />
      <Route path="/relations" component={Relations} />
      <Route path="/textes-reglementaires" component={TextesReglementaires} />
      <Route path="/organisation" component={Organisation} />
      <Route path="/scolarite" component={Scolarite} />
      <Route path="/bibliotheque" component={Bibliotheque} />
      <Route path="/bourses" component={Bourses} />
      <Route path="/recherche-details" component={RechercheDetails} />
      <Route path="/orientation" component={Orientation} />
      <Route path="/404" component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
