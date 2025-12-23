import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contacts() {
  return (
    <Layout>
      <section className="bg-muted py-16">
        <div className="container text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">Contactez-nous</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Une question ? Besoin d'informations ? Nos équipes sont à votre écoute.
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Formulaire */}
            <div className="space-y-8">
              <h2 className="font-serif text-3xl font-bold">Envoyez-nous un message</h2>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="nom" className="text-sm font-medium">Nom</label>
                    <Input id="nom" placeholder="Votre nom" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="prenom" className="text-sm font-medium">Prénom</label>
                    <Input id="prenom" placeholder="Votre prénom" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">Email</label>
                  <Input id="email" type="email" placeholder="votre@email.com" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="sujet" className="text-sm font-medium">Sujet</label>
                  <Input id="sujet" placeholder="Objet de votre message" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">Message</label>
                  <Textarea id="message" placeholder="Votre message..." className="min-h-[150px]" />
                </div>
                <Button type="submit" size="lg" className="w-full md:w-auto">
                  Envoyer le message
                </Button>
              </form>
            </div>

            {/* Informations */}
            <div className="space-y-8">
              <h2 className="font-serif text-3xl font-bold">Informations Pratiques</h2>
              <div className="grid gap-6">
                <Card>
                  <CardContent className="flex items-start gap-4 pt-6">
                    <MapPin className="h-6 w-6 text-primary shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-lg mb-1">Adresse</h3>
                      <p className="text-muted-foreground">
                        Campus Universitaire Ambohitsaina<br />
                        BP 566, Antananarivo 101<br />
                        Madagascar
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="flex items-start gap-4 pt-6">
                    <Phone className="h-6 w-6 text-primary shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-lg mb-1">Téléphone</h3>
                      <p className="text-muted-foreground">
                        +261 20 22 326 39
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Du lundi au vendredi, 8h-16h
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="flex items-start gap-4 pt-6">
                    <Mail className="h-6 w-6 text-primary shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-lg mb-1">Email</h3>
                      <p className="text-muted-foreground">
                        vohitsaina@univ-antananarivo.mg
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="flex items-start gap-4 pt-6">
                    <Clock className="h-6 w-6 text-primary shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-lg mb-1">Horaires d'ouverture</h3>
                      <p className="text-muted-foreground">
                        Lundi - Vendredi : 08h00 - 16h00<br />
                        Samedi - Dimanche : Fermé
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
