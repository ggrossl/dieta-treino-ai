"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Activity, Apple, Dumbbell, MessageCircle, TrendingUp, User, Calendar, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export default function DashboardPage() {
  const router = useRouter();
  const [hasUser, setHasUser] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simular verificação de usuário (substituir por lógica real depois)
    const checkUser = () => {
      const userData = localStorage.getItem("userData");
      setHasUser(!!userData);
      setLoading(false);
    };
    checkUser();
  }, []);

  // Se não tem usuário, redirecionar para onboarding
  useEffect(() => {
    if (!loading && !hasUser) {
      router.push("/onboarding");
    }
  }, [loading, hasUser, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="animate-pulse text-lg text-gray-600">Carregando...</div>
      </div>
    );
  }

  if (!hasUser) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 backdrop-blur-sm bg-white/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">FitAI Coach</h1>
                <p className="text-sm text-gray-500">Seu coach pessoal inteligente</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="rounded-full">
              <User className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Olá, Atleta! 👋</h2>
          <p className="text-gray-600">Vamos continuar sua jornada de transformação hoje</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-white/90 text-sm font-medium">Peso Atual</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold">75.2</span>
                <span className="text-xl">kg</span>
              </div>
              <p className="text-white/80 text-sm mt-2">-2.3 kg este mês</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-white/90 text-sm font-medium">Calorias Hoje</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold">1,847</span>
                <span className="text-xl">/ 2,100</span>
              </div>
              <Progress value={88} className="mt-3 h-2 bg-white/20" />
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-emerald-500 to-emerald-600 text-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-white/90 text-sm font-medium">Treinos Semana</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold">4</span>
                <span className="text-xl">/ 5</span>
              </div>
              <p className="text-white/80 text-sm mt-2">80% de adesão</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Ações Rápidas</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button
              onClick={() => router.push("/refeicao")}
              className="h-auto py-6 flex flex-col gap-3 bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-200 hover:border-blue-500 transition-all shadow-sm"
            >
              <Apple className="w-8 h-8 text-blue-500" />
              <span className="font-semibold">Registrar Refeição</span>
            </Button>

            <Button
              onClick={() => router.push("/treino")}
              className="h-auto py-6 flex flex-col gap-3 bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-200 hover:border-purple-500 transition-all shadow-sm"
            >
              <Dumbbell className="w-8 h-8 text-purple-500" />
              <span className="font-semibold">Meu Treino</span>
            </Button>

            <Button
              onClick={() => router.push("/checkin")}
              className="h-auto py-6 flex flex-col gap-3 bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-200 hover:border-emerald-500 transition-all shadow-sm"
            >
              <Calendar className="w-8 h-8 text-emerald-500" />
              <span className="font-semibold">Check-in Semanal</span>
            </Button>

            <Button
              onClick={() => router.push("/coach")}
              className="h-auto py-6 flex flex-col gap-3 bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-200 hover:border-orange-500 transition-all shadow-sm"
            >
              <MessageCircle className="w-8 h-8 text-orange-500" />
              <span className="font-semibold">Falar com Coach</span>
            </Button>
          </div>
        </div>

        {/* Today's Plan */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Diet Plan */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Dieta de Hoje</CardTitle>
                  <CardDescription>Plano personalizado para você</CardDescription>
                </div>
                <Target className="w-5 h-5 text-blue-500" />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <span className="font-medium text-gray-900">Café da Manhã</span>
                  <span className="text-sm text-gray-600">450 kcal</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium text-gray-900">Almoço</span>
                  <span className="text-sm text-gray-600">650 kcal</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium text-gray-900">Lanche</span>
                  <span className="text-sm text-gray-600">200 kcal</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium text-gray-900">Jantar</span>
                  <span className="text-sm text-gray-600">600 kcal</span>
                </div>
              </div>
              <Button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">
                Ver Plano Completo
              </Button>
            </CardContent>
          </Card>

          {/* Workout Plan */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Treino de Hoje</CardTitle>
                  <CardDescription>Treino A - Superiores</CardDescription>
                </div>
                <TrendingUp className="w-5 h-5 text-purple-500" />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Supino Reto</p>
                    <p className="text-sm text-gray-600">4x10-12</p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Remada Curvada</p>
                    <p className="text-sm text-gray-600">4x10-12</p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Desenvolvimento</p>
                    <p className="text-sm text-gray-600">3x12-15</p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Rosca Direta</p>
                    <p className="text-sm text-gray-600">3x12-15</p>
                  </div>
                </div>
              </div>
              <Button className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700">
                Iniciar Treino
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
