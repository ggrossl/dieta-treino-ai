"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronRight, ChevronLeft, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { OnboardingFormData } from "@/lib/types";

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<OnboardingFormData>>({
    sexo: "homem",
    objetivo: "emagrecer",
    nivel_treino: "intermediário",
  });

  const totalSteps = 5;

  const updateFormData = (field: keyof OnboardingFormData, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = () => {
    // Salvar dados localmente (substituir por API depois)
    localStorage.setItem("userData", JSON.stringify(formData));
    router.push("/");
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.nome && formData.email;
      case 2:
        return formData.sexo;
      case 3:
        return formData.data_nascimento && formData.altura_cm && formData.peso_atual_kg;
      case 4:
        return formData.objetivo;
      case 5:
        return formData.nivel_treino;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-4">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Bem-vindo ao FitAI Coach</h1>
          <p className="text-gray-600">Vamos personalizar sua experiência em poucos passos</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">
              Passo {step} de {totalSteps}
            </span>
            <span className="text-sm font-medium text-gray-600">{Math.round((step / totalSteps) * 100)}%</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-300"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        {/* Form Card */}
        <Card className="border-0 shadow-2xl">
          <CardHeader>
            <CardTitle className="text-2xl">
              {step === 1 && "Informações Básicas"}
              {step === 2 && "Seu Perfil"}
              {step === 3 && "Dados Físicos"}
              {step === 4 && "Seu Objetivo"}
              {step === 5 && "Nível de Treino"}
            </CardTitle>
            <CardDescription>
              {step === 1 && "Como podemos te chamar?"}
              {step === 2 && "Vamos personalizar sua experiência"}
              {step === 3 && "Precisamos conhecer você melhor"}
              {step === 4 && "O que você quer alcançar?"}
              {step === 5 && "Qual sua experiência com treinos?"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Step 1: Basic Info */}
            {step === 1 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="nome">Nome Completo</Label>
                  <Input
                    id="nome"
                    placeholder="Digite seu nome"
                    value={formData.nome || ""}
                    onChange={(e) => updateFormData("nome", e.target.value)}
                    className="h-12"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">E-mail</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={formData.email || ""}
                    onChange={(e) => updateFormData("email", e.target.value)}
                    className="h-12"
                  />
                </div>
              </div>
            )}

            {/* Step 2: Gender */}
            {step === 2 && (
              <RadioGroup
                value={formData.sexo}
                onValueChange={(value) => updateFormData("sexo", value)}
                className="grid grid-cols-2 gap-4"
              >
                <div>
                  <RadioGroupItem value="homem" id="homem" className="peer sr-only" />
                  <Label
                    htmlFor="homem"
                    className="flex flex-col items-center justify-center rounded-xl border-2 border-gray-200 bg-white p-8 hover:bg-gray-50 peer-data-[state=checked]:border-blue-500 peer-data-[state=checked]:bg-blue-50 cursor-pointer transition-all"
                  >
                    <span className="text-4xl mb-3">💪</span>
                    <span className="text-lg font-semibold">Homem</span>
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="mulher" id="mulher" className="peer sr-only" />
                  <Label
                    htmlFor="mulher"
                    className="flex flex-col items-center justify-center rounded-xl border-2 border-gray-200 bg-white p-8 hover:bg-gray-50 peer-data-[state=checked]:border-purple-500 peer-data-[state=checked]:bg-purple-50 cursor-pointer transition-all"
                  >
                    <span className="text-4xl mb-3">💃</span>
                    <span className="text-lg font-semibold">Mulher</span>
                  </Label>
                </div>
              </RadioGroup>
            )}

            {/* Step 3: Physical Data */}
            {step === 3 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="data_nascimento">Data de Nascimento</Label>
                  <Input
                    id="data_nascimento"
                    type="date"
                    value={formData.data_nascimento || ""}
                    onChange={(e) => updateFormData("data_nascimento", e.target.value)}
                    className="h-12"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="altura">Altura (cm)</Label>
                    <Input
                      id="altura"
                      type="number"
                      placeholder="170"
                      value={formData.altura_cm || ""}
                      onChange={(e) => updateFormData("altura_cm", parseInt(e.target.value))}
                      className="h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="peso">Peso (kg)</Label>
                    <Input
                      id="peso"
                      type="number"
                      step="0.1"
                      placeholder="70.5"
                      value={formData.peso_atual_kg || ""}
                      onChange={(e) => updateFormData("peso_atual_kg", parseFloat(e.target.value))}
                      className="h-12"
                    />
                  </div>
                </div>

                {/* Campos extras para mulheres */}
                {formData.sexo === "mulher" && (
                  <div className="space-y-4 pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-600">
                      Para personalizar melhor sua dieta, precisamos de algumas informações sobre seu ciclo menstrual
                    </p>
                    <div className="space-y-2">
                      <Label htmlFor="data_ultima_menstruacao">Data da Última Menstruação (opcional)</Label>
                      <Input
                        id="data_ultima_menstruacao"
                        type="date"
                        value={formData.data_ultima_menstruacao || ""}
                        onChange={(e) => updateFormData("data_ultima_menstruacao", e.target.value)}
                        className="h-12"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="ciclo_duracao">Duração do Ciclo (dias) (opcional)</Label>
                      <Input
                        id="ciclo_duracao"
                        type="number"
                        placeholder="28"
                        value={formData.ciclo_duracao_dias || ""}
                        onChange={(e) => updateFormData("ciclo_duracao_dias", parseInt(e.target.value))}
                        className="h-12"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 4: Goal */}
            {step === 4 && (
              <RadioGroup
                value={formData.objetivo}
                onValueChange={(value) => updateFormData("objetivo", value)}
                className="grid grid-cols-1 gap-3"
              >
                {[
                  { value: "emagrecer", label: "Emagrecer", emoji: "🔥", desc: "Perder gordura e definir" },
                  { value: "ganhar massa", label: "Ganhar Massa", emoji: "💪", desc: "Aumentar músculos" },
                  { value: "recomposição", label: "Recomposição", emoji: "⚡", desc: "Perder gordura e ganhar músculo" },
                  { value: "manutenção", label: "Manutenção", emoji: "🎯", desc: "Manter forma atual" },
                ].map((goal) => (
                  <div key={goal.value}>
                    <RadioGroupItem value={goal.value} id={goal.value} className="peer sr-only" />
                    <Label
                      htmlFor={goal.value}
                      className="flex items-center gap-4 rounded-xl border-2 border-gray-200 bg-white p-4 hover:bg-gray-50 peer-data-[state=checked]:border-blue-500 peer-data-[state=checked]:bg-blue-50 cursor-pointer transition-all"
                    >
                      <span className="text-3xl">{goal.emoji}</span>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900">{goal.label}</p>
                        <p className="text-sm text-gray-600">{goal.desc}</p>
                      </div>
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            )}

            {/* Step 5: Training Level */}
            {step === 5 && (
              <RadioGroup
                value={formData.nivel_treino}
                onValueChange={(value) => updateFormData("nivel_treino", value)}
                className="grid grid-cols-1 gap-3"
              >
                {[
                  { value: "iniciante", label: "Iniciante", emoji: "🌱", desc: "Pouca ou nenhuma experiência" },
                  { value: "intermediário", label: "Intermediário", emoji: "🚀", desc: "Treino há alguns meses" },
                  { value: "avançado", label: "Avançado", emoji: "🏆", desc: "Treino há anos, experiente" },
                ].map((level) => (
                  <div key={level.value}>
                    <RadioGroupItem value={level.value} id={level.value} className="peer sr-only" />
                    <Label
                      htmlFor={level.value}
                      className="flex items-center gap-4 rounded-xl border-2 border-gray-200 bg-white p-4 hover:bg-gray-50 peer-data-[state=checked]:border-purple-500 peer-data-[state=checked]:bg-purple-50 cursor-pointer transition-all"
                    >
                      <span className="text-3xl">{level.emoji}</span>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900">{level.label}</p>
                        <p className="text-sm text-gray-600">{level.desc}</p>
                      </div>
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-3 pt-6">
              {step > 1 && (
                <Button onClick={handleBack} variant="outline" className="flex-1 h-12">
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Voltar
                </Button>
              )}
              <Button
                onClick={handleNext}
                disabled={!isStepValid()}
                className="flex-1 h-12 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
              >
                {step === totalSteps ? "Finalizar" : "Próximo"}
                {step < totalSteps && <ChevronRight className="w-4 h-4 ml-2" />}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
