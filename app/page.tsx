import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  GraduationCap,
  Users,
  MessageSquare,
  ClipboardList,
  FileText,
  Linkedin,
} from "lucide-react";
import Link from "next/link";
import { eventData } from "@/lib/data";

const getIconForMesa = (id: number) => {
  switch (id) {
    case 1:
      return <Users className="h-6 w-6" />;
    case 2:
      return <MessageSquare className="h-6 w-6" />;
    case 3:
      return <GraduationCap className="h-6 w-6" />;
    case 4:
      return <FileText className="h-6 w-6" />;
    default:
      return <ClipboardList className="h-6 w-6" />;
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-foreground mb-2">
              Programa de Mentoria UniSenai PR 2025
            </h1>
            <p className="text-lg text-muted-foreground">
              Dados coletados durante o evento de dinâmica em grupo
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-semibold text-foreground mb-4">
            Resultados por Mesa Temática
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Durante a dinâmica, os participantes foram organizados em 4 mesas
            temáticas, cada uma focada em aspectos fundamentais do
            desenvolvimento profissional e pessoal.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {eventData.mesas.map((mesa) => (
            <Card
              key={mesa.id}
              className="h-[500px] flex flex-col" // altura fixa + flex
            >
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-accent text-accent-foreground">
                    {getIconForMesa(mesa.id)}
                  </div>
                  <div>
                    <CardTitle className="text-xl">
                      Mesa {mesa.id}: {mesa.titulo}
                    </CardTitle>
                    <CardDescription>
                      {mesa.itens.length} contribuições coletadas
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                <div className="space-y-3">
                  {mesa.itens.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                    >
                      <Badge variant="secondary" className="mt-0.5 text-xs">
                        {item.id}
                      </Badge>
                      <p className="text-sm text-foreground leading-relaxed">
                        {item.texto}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Summary */}
        <div className="mt-12 text-center">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="flex items-center justify-center gap-2">
                <ClipboardList className="h-5 w-5" />
                Resumo do Evento
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Mesas */}
                <div className="flex flex-col items-center">
                  <Users className="h-6 w-6 text-accent mb-2" />
                  <div className="text-3xl font-bold text-foreground">4</div>
                  <div className="text-sm text-muted-foreground">Mesas</div>
                </div>

                {/* Contribuições */}
                <div className="flex flex-col items-center">
                  <MessageSquare className="h-6 w-6 text-accent mb-2" />
                  <div className="text-3xl font-bold text-foreground">76</div>
                  <div className="text-sm text-muted-foreground">
                    Contribuições
                  </div>
                </div>

                {/* Ano */}
                <div className="flex flex-col items-center">
                  <GraduationCap className="h-6 w-6 text-accent mb-2" />
                  <div className="text-3xl font-bold text-foreground">2025</div>
                  <div className="text-sm text-muted-foreground">Ano</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-16">
        <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Institucional */}
          <p className="text-muted-foreground text-sm">
            © 2025 UniSenai PR — Programa de Mentoria
          </p>

          {/* Dev credits */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <span className="text-xs">🚀</span>
              Desenvolvido por
            </span>
            <Link
              href="https://github.com/AdrianNetto"
              target="_blank"
              className="flex items-center gap-1 underline decoration-dotted hover:text-accent transition-colors"
            >
              <Linkedin className="h-4 w-4" />
              Adrian
            </Link>
            <span>&</span>
            <Link
              href="https://github.com/caieteC137"
              target="_blank"
              className="flex items-center gap-1 underline decoration-dotted hover:text-accent transition-colors"
            >
              <Linkedin className="h-4 w-4" />
              Caio
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
