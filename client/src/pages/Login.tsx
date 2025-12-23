import { useEffect } from "react";
import { useLocation, Redirect } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LogIn, Shield, CheckCircle } from "lucide-react";

export default function Login() {
  const { user, isLoading } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    // Si l'utilisateur est déjà connecté, rediriger vers admin s'il est admin, sinon vers l'accueil
    if (user && !isLoading) {
      if (user.role === "admin") {
        setLocation("/admin");
      } else {
        setLocation("/");
      }
    }
  }, [user, isLoading, setLocation]);

  const handleLogin = () => {
    // Rediriger vers l'endpoint OAuth
    const redirectUrl = `${window.location.origin}/admin`;
    window.location.href = `/api/auth/login?redirect=${encodeURIComponent(redirectUrl)}`;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Vérification de l'authentification...</p>
        </div>
      </div>
    );
  }

  if (user) {
    return <Redirect to={user.role === "admin" ? "/admin" : "/"} />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-slate-900 dark:via-blue-950 dark:to-slate-800 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
            <Shield className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Espace d'Administration</h1>
          <p className="text-muted-foreground">
            Université d'Antananarivo
          </p>
        </div>

        <Card className="shadow-lg border-2">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl text-center">Connexion</CardTitle>
            <CardDescription className="text-center">
              Connectez-vous avec votre compte Manus pour accéder au back-office
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-sm text-muted-foreground">
                <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span>Gestion des actualités et événements</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-muted-foreground">
                <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span>Administration des établissements et formations</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-muted-foreground">
                <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span>Interface sécurisée et intuitive</span>
              </div>
            </div>

            <Button 
              onClick={handleLogin} 
              className="w-full h-12 text-base font-semibold"
              size="lg"
            >
              <LogIn className="mr-2 h-5 w-5" />
              Se connecter avec Manus
            </Button>

            <div className="text-center text-xs text-muted-foreground">
              <p>Accès réservé aux administrateurs autorisés</p>
              <p className="mt-1">
                Vous serez redirigé vers la page de connexion sécurisée Manus
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 text-center">
          <Button
            variant="ghost"
            onClick={() => setLocation("/")}
            className="text-muted-foreground hover:text-foreground"
          >
            ← Retour au site
          </Button>
        </div>
      </div>
    </div>
  );
}
