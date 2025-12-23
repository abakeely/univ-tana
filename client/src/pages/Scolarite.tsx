import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { GraduationCap, FileCheck, Calendar, Compass, Info, MapPin, Phone, Mail, Globe } from "lucide-react";

// Données des concours basées sur la capture d'écran
const concoursData = [
  {
    etablissement: "École Supérieure Polytechnique d'Antananarivo (ESPA)",
    dateDepot: "Du 12 septembre 2023 au 10 novembre 2023 (12h00)",
    dateConcours: "Mercredi 15 novembre 2023",
    lieu: "ESPA Vontovorona",
    frais: "50 000 Ar",
    contact: {
      service: "Service de la Scolarité",
      lieu: "Vontovorona",
      tel: "+261 34 05 733 38",
      email: "scolarite.espa@gmail.com",
      web: "http://www.espa.mg",
      facebook: "https://www.facebook.com/Polytechnique.Antananarivo"
    }
  },
  {
    etablissement: "École Supérieure des Sciences Agronomiques (ESSA)",
    dateDepot: "Du 02 octobre 2023 au 17 novembre 2023",
    dateConcours: "21 novembre 2023",
    lieu: "Campus Ankatso",
    frais: "60 000 Ar",
    contact: {
      service: "Service de la Scolarité",
      lieu: "Ankatso",
      tel: "+261 34 05 733 39",
      email: "essa.agronomie@gmail.com",
      facebook: "https://www.facebook.com/essa.univ.antananarivo"
    }
  },
  {
    etablissement: "Faculté d'Économie, de Gestion et de Sociologie (EGS)",
    dateDepot: "Du 09 octobre 2023 au 10 novembre 2023",
    dateConcours: "Mardi 14 novembre 2023",
    lieu: "Campus Ankatso",
    frais: "40 000 Ar",
    contact: {
      service: "Service de la Scolarité",
      lieu: "Ankatso - Porte 108",
      tel: "+261 34 05 733 40",
      email: "egs.scolarite@univ-antananarivo.mg",
      web: "http://egs.univ-antananarivo.mg"
    }
  },
  {
    etablissement: "École Normale Supérieure (ENS)",
    dateDepot: "Du 11 septembre 2023 au 13 octobre 2023",
    dateConcours: "Mardi 17 octobre 2023",
    lieu: "ENS Ampefiloha",
    frais: "50 000 Ar",
    contact: {
      service: "Service de la Scolarité",
      lieu: "Ampefiloha",
      tel: "+261 34 05 733 41",
      web: "http://www.ens-antananarivo.mg"
    }
  },
  {
    etablissement: "Faculté des Sciences",
    dateDepot: "Du 16 octobre 2023 au 17 novembre 2023",
    dateConcours: "22 novembre 2023",
    lieu: "Campus Ankatso",
    frais: "35 000 Ar",
    contact: {
      service: "Service de la Scolarité",
      lieu: "Ankatso - Bloc Scientifique",
      tel: "+261 34 05 733 42",
      email: "fac.sciences@univ-antananarivo.mg"
    }
  },
  {
    etablissement: "Faculté des Lettres et Sciences Humaines (FLSH)",
    dateDepot: "Du 23 octobre 2023 au 24 novembre 2023",
    dateConcours: "28 novembre 2023",
    lieu: "Campus Ankatso",
    frais: "30 000 Ar",
    contact: {
      service: "Service de la Scolarité",
      lieu: "Ankatso",
      tel: "+261 34 05 733 43",
      facebook: "https://www.facebook.com/FLSH.Antananarivo"
    }
  },
  {
    etablissement: "Faculté de Médecine",
    dateDepot: "Du 02 octobre 2023 au 03 novembre 2023",
    dateConcours: "08 novembre 2023",
    lieu: "Campus Ankatso",
    frais: "70 000 Ar",
    contact: {
      service: "Service de la Scolarité",
      lieu: "Ankatso - Faculté de Médecine",
      tel: "+261 34 05 733 44",
      email: "medecine.scolarite@gmail.com"
    }
  },
  {
    etablissement: "Faculté de Droit et Sciences Politiques (FDSP)",
    dateDepot: "Du 09 octobre 2023 au 10 novembre 2023",
    dateConcours: "15 novembre 2023",
    lieu: "Campus Ankatso",
    frais: "45 000 Ar",
    contact: {
      service: "Service de la Scolarité",
      lieu: "Ankatso - FDSP",
      tel: "+261 34 05 733 45",
      email: "fdsp.scolarite@univ-antananarivo.mg"
    }
  }
];

export default function Scolarite() {
  return (
    <Layout>
      <section className="bg-blue-900 text-white py-20">
        <div className="container">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Scolarité & Admission</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            Toutes les informations pour votre parcours universitaire : de l'admission à la délivrance du diplôme.
          </p>
        </div>
      </section>

      {/* Section Concours */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="flex items-center gap-3 mb-8">
            <Calendar className="h-8 w-8 text-blue-700" />
            <h2 className="font-serif text-3xl font-bold text-gray-900">Concours et tests d'entrée en 1ère année</h2>
          </div>
          
          <p className="text-gray-600 mb-8 max-w-4xl">
            Retrouvez ci-dessous les dates à retenir pour les concours d'entrée dans les différents établissements de l'Université d'Antananarivo. 
            Cliquez sur "Détails" pour voir les modalités d'inscription et les contacts.
          </p>

          <div className="rounded-md border shadow-sm overflow-hidden">
            <Table>
              <TableHeader className="bg-gray-50">
                <TableRow>
                  <TableHead className="font-bold text-gray-900 w-[30%]">Établissement</TableHead>
                  <TableHead className="font-bold text-gray-900">Date limite de dépôt</TableHead>
                  <TableHead className="font-bold text-gray-900">Date du concours</TableHead>
                  <TableHead className="font-bold text-gray-900 text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {concoursData.map((concours, index) => (
                  <TableRow key={index} className="hover:bg-blue-50/50 transition-colors">
                    <TableCell className="font-medium text-blue-900">{concours.etablissement}</TableCell>
                    <TableCell>{concours.dateDepot}</TableCell>
                    <TableCell>{concours.dateConcours}</TableCell>
                    <TableCell className="text-right">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button size="sm" className="bg-blue-700 hover:bg-blue-800 gap-2">
                            <Info className="h-4 w-4" />
                            Détails
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[600px]">
                          <DialogHeader>
                            <DialogTitle className="text-2xl font-serif text-blue-900 mb-2">
                              {concours.etablissement}
                            </DialogTitle>
                            <DialogDescription>
                              Détails du concours d'entrée en 1ère année
                            </DialogDescription>
                          </DialogHeader>
                          
                          <div className="grid gap-6 py-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-1">
                                <h4 className="font-semibold text-sm text-gray-500 uppercase">Date limite de dépôt</h4>
                                <p className="font-medium">{concours.dateDepot}</p>
                              </div>
                              <div className="space-y-1">
                                <h4 className="font-semibold text-sm text-gray-500 uppercase">Date du concours</h4>
                                <p className="font-medium text-blue-700">{concours.dateConcours}</p>
                              </div>
                              <div className="space-y-1">
                                <h4 className="font-semibold text-sm text-gray-500 uppercase">Lieu du concours</h4>
                                <p className="font-medium">{concours.lieu}</p>
                              </div>
                              <div className="space-y-1">
                                <h4 className="font-semibold text-sm text-gray-500 uppercase">Droit d'inscription</h4>
                                <p className="font-medium">{concours.frais}</p>
                              </div>
                            </div>

                            <div className="bg-gray-50 p-4 rounded-lg border space-y-3">
                              <h4 className="font-bold text-gray-900 flex items-center gap-2">
                                <Info className="h-4 w-4" /> Renseignements
                              </h4>
                              <div className="space-y-2 text-sm">
                                <div className="flex items-start gap-2">
                                  <MapPin className="h-4 w-4 text-gray-500 mt-0.5" />
                                  <span>{concours.contact.service}, {concours.contact.lieu}</span>
                                </div>
                                {concours.contact.tel && (
                                  <div className="flex items-center gap-2">
                                    <Phone className="h-4 w-4 text-gray-500" />
                                    <span>{concours.contact.tel}</span>
                                  </div>
                                )}
                                {concours.contact.email && (
                                  <div className="flex items-center gap-2">
                                    <Mail className="h-4 w-4 text-gray-500" />
                                    <a href={`mailto:${concours.contact.email}`} className="text-blue-600 hover:underline">
                                      {concours.contact.email}
                                    </a>
                                  </div>
                                )}
                                {concours.contact.web && (
                                  <div className="flex items-center gap-2">
                                    <Globe className="h-4 w-4 text-gray-500" />
                                    <a href={concours.contact.web} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                                      Site web officiel
                                    </a>
                                  </div>
                                )}
                                {concours.contact.facebook && (
                                  <div className="flex items-center gap-2">
                                    <svg className="h-4 w-4 text-gray-500 fill-current" viewBox="0 0 24 24">
                                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                                    </svg>
                                    <a href={concours.contact.facebook} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                                      Page Facebook
                                    </a>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </section>

      {/* Autres Services */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold text-gray-900 mb-8 text-center">Autres Services de Scolarité</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Diplômes Sécurisés */}
            <Card className="border-t-4 border-t-green-600 hover:shadow-lg transition-shadow bg-white">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <FileCheck className="h-6 w-6 text-green-600" />
                  <CardTitle>Diplômes Sécurisés</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  L'Université délivre désormais des diplômes sécurisés infalsifiables. Vérifiez l'authenticité d'un diplôme en ligne.
                </p>
                <Button variant="outline" className="w-full border-green-600 text-green-700 hover:bg-green-50">Vérifier un diplôme</Button>
              </CardContent>
            </Card>

            {/* Orientation */}
            <Card className="border-t-4 border-t-orange-600 hover:shadow-lg transition-shadow bg-white">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Compass className="h-6 w-6 text-orange-600" />
                  <CardTitle>Orientation</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Besoin d'aide pour choisir votre filière ? Notre module d'orientation vous guide selon votre profil et vos aspirations.
                </p>
                <Button variant="outline" className="w-full border-orange-600 text-orange-700 hover:bg-orange-50">Accéder au module</Button>
              </CardContent>
            </Card>

            {/* Baccalauréat */}
            <Card className="border-t-4 border-t-purple-600 hover:shadow-lg transition-shadow bg-white">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <GraduationCap className="h-6 w-6 text-purple-600" />
                  <CardTitle>Baccalauréat</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  L'Université d'Antananarivo organise l'examen du Baccalauréat pour la province d'Antananarivo.
                </p>
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1">Résultats</Button>
                  <Button variant="outline" className="flex-1">Convocations</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
}
