import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, Image as ImageIcon, Gavel } from "lucide-react";

export default function Organisation() {
  return (
    <Layout>
      <section className="bg-slate-100 py-16">
        <div className="container">
          <h1 className="font-serif text-4xl font-bold text-gray-900 mb-4">Organisation & Gestion</h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Retrouvez ici les documents officiels, procès-verbaux, logos et correspondances administratives de l'Université.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container grid md:grid-cols-2 gap-12">
          
          {/* Logos et Identité Visuelle */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <ImageIcon className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle>Logos Officiels</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-6 text-sm">
                Téléchargez les logos officiels de la Présidence et des Établissements pour vos documents officiels.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="border p-4 rounded text-center hover:bg-gray-50 cursor-pointer">
                  <div className="h-16 bg-gray-200 rounded mb-2 flex items-center justify-center text-xs text-gray-500">Logo Présidence</div>
                  <Button variant="outline" size="sm" className="w-full text-xs">
                    <Download className="h-3 w-3 mr-1" /> PNG
                  </Button>
                </div>
                <div className="border p-4 rounded text-center hover:bg-gray-50 cursor-pointer">
                  <div className="h-16 bg-gray-200 rounded mb-2 flex items-center justify-center text-xs text-gray-500">Pack Établissements</div>
                  <Button variant="outline" size="sm" className="w-full text-xs">
                    <Download className="h-3 w-3 mr-1" /> ZIP
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Procès Verbaux */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-red-100 rounded-lg">
                  <Gavel className="h-6 w-6 text-red-600" />
                </div>
                <CardTitle>Procès Verbaux - Conseil d'Administration</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {[2024, 2023, 2022].map((year) => (
                  <li key={year} className="flex items-center justify-between p-3 bg-gray-50 rounded hover:bg-gray-100 transition-colors">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-gray-400" />
                      <span className="text-sm font-medium text-gray-700">PV Conseil d'Administration {year}</span>
                    </div>
                    <Button variant="ghost" size="sm" className="text-blue-600">
                      <Download className="h-4 w-4" />
                    </Button>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Correspondances */}
          <Card className="md:col-span-2">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-green-100 rounded-lg">
                  <FileText className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle>Correspondances Officielles</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-4 border rounded-lg">
                  <h4 className="font-bold text-gray-900 mb-2">Présidence de la République (PRM)</h4>
                  <p className="text-xs text-gray-500 mb-4">Notes, décrets et communications officielles.</p>
                  <Button variant="link" className="p-0 h-auto text-blue-600 text-sm">Voir les documents</Button>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-bold text-gray-900 mb-2">Primature (PM)</h4>
                  <p className="text-xs text-gray-500 mb-4">Circulaires et arrêtés gouvernementaux.</p>
                  <Button variant="link" className="p-0 h-auto text-blue-600 text-sm">Voir les documents</Button>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-bold text-gray-900 mb-2">Ministère (MESUPRES)</h4>
                  <p className="text-xs text-gray-500 mb-4">Textes réglementaires de l'enseignement supérieur.</p>
                  <Button variant="link" className="p-0 h-auto text-blue-600 text-sm">Voir les documents</Button>
                </div>
              </div>
            </CardContent>
          </Card>

        </div>
      </section>
    </Layout>
  );
}
