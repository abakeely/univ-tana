import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { User, GraduationCap, Shield } from "lucide-react";
import { Menu, Search, Globe } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Header() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const ListItem = ({ className, title, href, children, ...props }: any) => {
    return (
      <li>
        <NavigationMenuLink asChild>
          <Link 
            href={href}
            className={cn(
              "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
              className
            )}
            {...props}
          >
            <div className="text-sm font-medium leading-none">{title}</div>
            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
              {children}
            </p>
          </Link>
        </NavigationMenuLink>
      </li>
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative flex h-16 w-16 items-center justify-center transition-transform group-hover:scale-105">
            <img src="/logo_univ_transparent.png" alt="Logo Université d'Antananarivo" className="w-full h-full object-contain rounded-full bg-white/10" />
          </div>
          <div className="hidden flex-col md:flex">
            <span className="font-serif text-lg font-bold leading-none text-foreground">
              Université
            </span>
            <span className="text-sm font-medium leading-none text-muted-foreground">
              d'Antananarivo
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex ml-16">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <Link href="/">
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    Accueil
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger>L'Université</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    <ListItem href="/universite" title="Historique">
                      L'histoire de notre institution depuis sa création.
                    </ListItem>
                    <ListItem href="/universite/organigramme" title="Organigramme">
                      Structure hiérarchique et organisationnelle.
                    </ListItem>
                    <ListItem href="/organisation" title="Organisation et gestion">
                      Fonctionnement administratif.
                    </ListItem>
                    <ListItem href="/organisation" title="Logos">
                      Présidence et Établissements.
                    </ListItem>
                    <ListItem href="/actualites" title="Actus & Dernières nouvelles">
                      Toute l'actualité de l'université.
                    </ListItem>
                    <ListItem href="/universite" title="Appels d'offre & candidature">
                      Opportunités et recrutements.
                    </ListItem>
                    <ListItem href="/organisation" title="Correspondances">
                      PRM / PM / MESUPRES.
                    </ListItem>
                    <ListItem href="/organisation" title="Procès verbaux">
                      Conseil d'Administration.
                    </ListItem>
                    <ListItem href="/universite" title="Communiqué">
                      Conseil Scientifique - Bourses.
                    </ListItem>
                    <ListItem href="/textes-reglementaires" title="Textes réglementaires">
                      Lois et décisions sur l'autonomie.
                    </ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger>Formation</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    <ListItem href="/formations" title="Établissements">
                      Liste des facultés et écoles.
                    </ListItem>
                    <ListItem href="/scolarite" title="Diplômes sécurisés">
                      Authentification et délivrance.
                    </ListItem>
                    <ListItem href="/scolarite" title="Examen du Baccalauréat">
                      Informations et résultats.
                    </ListItem>
                    <ListItem href="/scolarite" title="Admission">
                      Procédures d'inscription.
                    </ListItem>
                    <ListItem href="/formations" title="Nos offres de formation">
                      Catalogue complet des cursus.
                    </ListItem>
                    <ListItem href="/orientation" title="Orientation Scolaire">
                      Et Professionnelle.
                    </ListItem>
                    <ListItem href="/formations" title="Le système LMD">
                      Comprendre le fonctionnement.
                    </ListItem>
                    <ListItem href="/campus" title="Les Campus">
                      Lieux d'enseignement.
                    </ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger>Recherche</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    <ListItem href="/recherche" title="Écoles Doctorales">
                      Formation doctorale.
                    </ListItem>
                    <ListItem href="/recherche-details" title="Formulaires de pré-projet">
                      Soumission de projets.
                    </ListItem>
                    <ListItem href="/recherche-details" title="Doctoriales">
                      Événements scientifiques.
                    </ListItem>
                    <ListItem href="/recherche" title="Politiques de recherche">
                      Stratégie scientifique.
                    </ListItem>
                    <ListItem href="/recherche" title="La Recherche et ED">
                      Organisation de la recherche.
                    </ListItem>
                    <ListItem href="/recherche-details" title="Promotion">
                      Conférences et Publications.
                    </ListItem>
                    <ListItem href="/recherche-details" title="Cellule de Soutien">
                      Pour la Formation et la Recherche.
                    </ListItem>
                    <ListItem href="/recherche" title="Appels à projets">
                      ARES, Mini-projets, etc.
                    </ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger>Vivre au Campus</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    <ListItem href="/bibliotheque" title="Bibliothèques">
                      Ressources documentaires.
                    </ListItem>
                    <ListItem href="/campus" title="Sports & Cultures">
                      Activités extra-scolaires.
                    </ListItem>
                    <ListItem href="/bourses" title="Bourse d'études">
                      Aides financières.
                    </ListItem>
                    <ListItem href="/campus" title="Logement">
                      Cités universitaires.
                    </ListItem>
                    <ListItem href="/campus" title="Prévention & Santé">
                      Services médicaux.
                    </ListItem>
                    <ListItem href="/campus" title="Plan du Campus">
                      Carte et accès.
                    </ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger>Relations</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    <ListItem href="/relations" title="Relations internationales">
                      Coopération mondiale.
                    </ListItem>
                    <ListItem href="/relations" title="Relations de partenariats">
                      Entreprises et institutions.
                    </ListItem>
                    <ListItem href="/relations" title="Politique Institutionnelle">
                      Stratégie partenariale.
                    </ListItem>
                    <ListItem href="/relations" title="Coopérations Stratégiques">
                      Accords majeurs.
                    </ListItem>
                    <ListItem href="/relations" title="Universités Étrangères">
                      Réseau académique.
                    </ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link href="/contacts">
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    Contacts
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
            <Globe className="h-5 w-5" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-serif">
                Espace Numérique
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href="/login" className="flex items-center">
                  <User className="mr-2 h-4 w-4" />
                  <span>Espace Étudiant</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/login" className="flex items-center">
                  <GraduationCap className="mr-2 h-4 w-4" />
                  <span>Espace Enseignant</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/login" className="flex items-center">
                  <Shield className="mr-2 h-4 w-4" />
                  <span>Administration</span>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="lg:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col gap-4 mt-8">
                <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium hover:text-primary">
                  Accueil
                </Link>
                <Link href="/universite" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium hover:text-primary">
                  L'Université
                </Link>
                <Link href="/formations" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium hover:text-primary">
                  Formation
                </Link>
                <Link href="/recherche" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium hover:text-primary">
                  Recherche
                </Link>
                <Link href="/campus" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium hover:text-primary">
                  Vivre au Campus
                </Link>
                <Link href="/relations" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium hover:text-primary">
                  Relations
                </Link>
                <Link href="/contacts" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium hover:text-primary">
                  Contacts
                </Link>
                <div className="h-px bg-border my-2" />
                <Button asChild className="w-full bg-primary text-primary-foreground">
                  <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                    Espace Numérique
                  </Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
