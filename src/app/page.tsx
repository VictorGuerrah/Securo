import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="grid min-h-dvh place-items-center px-5 py-12">
      <Card className="w-full max-w-lg">
        <CardContent className="space-y-4 px-7 py-4 sm:px-10">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Bem-vindo ao Securo</h1>
          <p className="text-base leading-relaxed text-muted-foreground">
            Ambiente local de desenvolvimento do app financeiro.
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
