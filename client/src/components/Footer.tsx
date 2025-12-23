import { Link } from "wouter";
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Footer() {
  return (
    <footer className="bg-muted/30 border-t border-border/50 pt-16 pb-8">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand & About */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center">
                <img src="/logo_univ_transparent.png" alt="Logo UA" className="w-full h-full object-contain rounded-full bg-white/10" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg font-bold leading-none text-foreground">
                  Université
                </span>
                <span className="text-sm font-medium leading-none text-muted-foreground">
                  d'Antananarivo
                </span>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              "Think Global, Act National". L'Université d'Antananarivo s'engage à former les leaders de demain en alliant excellence académique et impact local.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-bold mb-6 text-foreground">Liens Rapides</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/universite">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">À propos de l'Université</a>
                </Link>
              </li>
              <li>
                <Link href="/formations">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">Nos Formations</a>
                </Link>
              </li>
              <li>
                <Link href="/recherche">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">Recherche & Innovation</a>
                </Link>
              </li>
              <li>
                <Link href="/campus">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">Vie Étudiante</a>
                </Link>
              </li>
              <li>
                <Link href="/actualites">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">Actualités & Événements</a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-lg font-bold mb-6 text-foreground">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">
                  Campus Universitaire Ambohitsaina,<br />
                  BP 566, Antananarivo 101,<br />
                  Madagascar
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span className="text-sm text-muted-foreground">+261 20 22 326 39</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span className="text-sm text-muted-foreground">vohitsaina@univ-antananarivo.mg</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-serif text-lg font-bold mb-6 text-foreground">Newsletter</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Restez informé des dernières actualités et événements de l'université.
            </p>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <Input 
                type="email" 
                placeholder="Votre adresse email" 
                className="bg-background border-border focus:border-primary"
              />
              <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                S'abonner
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            © {new Date().getFullYear()} Université d'Antananarivo. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            <Link href="/mentions-legales">
              <a className="text-sm text-muted-foreground hover:text-primary transition-colors">Mentions Légales</a>
            </Link>
            <Link href="/confidentialite">
              <a className="text-sm text-muted-foreground hover:text-primary transition-colors">Politique de Confidentialité</a>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
