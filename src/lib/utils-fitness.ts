// ====================================================================
// UTILITÁRIOS PARA CÁLCULOS DE DIETA E TREINO
// ====================================================================

import type { Usuario, CheckinSemanal } from "./types";

// ====================================================================
// CÁLCULOS DE FASE DO CICLO MENSTRUAL
// ====================================================================

export function calcularFaseCiclo(
  dataUltimaMenstruacao: string,
  cicloDuracaoDias: number = 28
): "folicular" | "ovulacao" | "lutea" | "menstrual" | null {
  if (!dataUltimaMenstruacao) return null;

  const hoje = new Date();
  const ultimaMenstruacao = new Date(dataUltimaMenstruacao);
  const diasDesdeMenstruacao = Math.floor(
    (hoje.getTime() - ultimaMenstruacao.getTime()) / (1000 * 60 * 60 * 24)
  );

  const diaAtualCiclo = diasDesdeMenstruacao % cicloDuracaoDias;

  if (diaAtualCiclo <= 5) return "menstrual";
  if (diaAtualCiclo <= 13) return "folicular";
  if (diaAtualCiclo <= 16) return "ovulacao";
  return "lutea";
}

// ====================================================================
// CÁLCULOS DE TMB (Taxa Metabólica Basal)
// ====================================================================

export function calcularTMB(usuario: Usuario): number {
  const idade = calcularIdade(usuario.data_nascimento);
  const peso = usuario.peso_atual_kg;
  const altura = usuario.altura_cm;

  // Fórmula de Harris-Benedict revisada
  if (usuario.sexo === "homem") {
    return 88.362 + 13.397 * peso + 4.799 * altura - 5.677 * idade;
  } else {
    return 447.593 + 9.247 * peso + 3.098 * altura - 4.33 * idade;
  }
}

export function calcularIdade(dataNascimento: string): number {
  const hoje = new Date();
  const nascimento = new Date(dataNascimento);
  let idade = hoje.getFullYear() - nascimento.getFullYear();
  const mes = hoje.getMonth() - nascimento.getMonth();
  if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
    idade--;
  }
  return idade;
}

// ====================================================================
// CÁLCULOS DE TDEE (Total Daily Energy Expenditure)
// ====================================================================

export function calcularTDEE(tmb: number, nivelTreino: string): number {
  const multiplicadores = {
    iniciante: 1.375, // Exercício leve (1-3 dias/semana)
    intermediário: 1.55, // Exercício moderado (3-5 dias/semana)
    avançado: 1.725, // Exercício intenso (6-7 dias/semana)
  };

  return tmb * (multiplicadores[nivelTreino as keyof typeof multiplicadores] || 1.55);
}

// ====================================================================
// AJUSTES CALÓRICOS BASEADOS EM OBJETIVO
// ====================================================================

export function calcularCaloriasObjetivo(tdee: number, objetivo: string, sexo: string): number {
  const ajustes = {
    emagrecer: sexo === "mulher" ? -300 : -500, // Mulheres: déficit menor
    "ganhar massa": sexo === "mulher" ? 200 : 300,
    recomposição: 0,
    manutenção: 0,
  };

  return Math.round(tdee + (ajustes[objetivo as keyof typeof ajustes] || 0));
}

// ====================================================================
// DISTRIBUIÇÃO DE MACROS
// ====================================================================

export function calcularMacros(
  calorias: number,
  peso: number,
  objetivo: string,
  sexo: string
): { proteinas: number; carboidratos: number; gorduras: number } {
  // Proteína: 1.8-2.2g/kg para homens, 1.6-2.0g/kg para mulheres
  const proteinaPorKg = sexo === "mulher" ? 1.8 : 2.0;
  const proteinas = Math.round(peso * proteinaPorKg);
  const caloriasProteina = proteinas * 4;

  // Gordura: 25-30% das calorias
  const percentualGordura = 0.27;
  const caloriasGordura = calorias * percentualGordura;
  const gorduras = Math.round(caloriasGordura / 9);

  // Carboidratos: resto das calorias
  const caloriasCarbo = calorias - caloriasProteina - caloriasGordura;
  const carboidratos = Math.round(caloriasCarbo / 4);

  return { proteinas, carboidratos, gorduras };
}

// ====================================================================
// ANÁLISE DE PROGRESSO
// ====================================================================

export function analisarProgresso(checkins: CheckinSemanal[]): {
  tendenciaPeso: "subindo" | "descendo" | "estável";
  variacaoPeso: number;
  mediaFome: number;
  mediaEnergia: number;
  mediaSono: number;
} {
  if (checkins.length < 2) {
    return {
      tendenciaPeso: "estável",
      variacaoPeso: 0,
      mediaFome: 3,
      mediaEnergia: 3,
      mediaSono: 3,
    };
  }

  const ordenados = [...checkins].sort(
    (a, b) => new Date(b.data_checkin).getTime() - new Date(a.data_checkin).getTime()
  );

  const pesoAtual = ordenados[0].peso_atual_kg;
  const pesoAnterior = ordenados[1].peso_atual_kg;
  const variacaoPeso = pesoAtual - pesoAnterior;

  let tendenciaPeso: "subindo" | "descendo" | "estável" = "estável";
  if (variacaoPeso > 0.3) tendenciaPeso = "subindo";
  if (variacaoPeso < -0.3) tendenciaPeso = "descendo";

  const mediaFome =
    checkins.reduce((acc, c) => acc + c.fome_nivel, 0) / checkins.length;
  const mediaEnergia =
    checkins.reduce((acc, c) => acc + c.energia_treino_nivel, 0) / checkins.length;
  const mediaSono =
    checkins.reduce((acc, c) => acc + c.sono_nivel, 0) / checkins.length;

  return {
    tendenciaPeso,
    variacaoPeso: Math.round(variacaoPeso * 10) / 10,
    mediaFome: Math.round(mediaFome * 10) / 10,
    mediaEnergia: Math.round(mediaEnergia * 10) / 10,
    mediaSono: Math.round(mediaSono * 10) / 10,
  };
}

// ====================================================================
// RECOMENDAÇÕES DE AJUSTE BASEADAS EM CHECK-IN
// ====================================================================

export function gerarRecomendacoesAjuste(
  usuario: Usuario,
  checkin: CheckinSemanal,
  progresso: ReturnType<typeof analisarProgresso>
): {
  ajusteCaloricoRecomendado: number;
  razao: string;
  consideracoesCiclo?: string;
} {
  let ajusteCaloricoRecomendado = 0;
  let razao = "";
  let consideracoesCiclo: string | undefined;

  // Considerar fase do ciclo para mulheres
  if (usuario.sexo === "mulher" && checkin.fase_ciclo) {
    if (checkin.fase_ciclo === "lutea" || checkin.fase_ciclo === "menstrual") {
      consideracoesCiclo =
        "Fase lútea/menstrual: retenção de líquidos é normal. Não reduzir calorias.";
      
      // Não fazer ajustes negativos nessas fases
      if (progresso.tendenciaPeso === "subindo") {
        ajusteCaloricoRecomendado = 0;
        razao = "Peso subindo, mas fase do ciclo causa retenção. Manter calorias.";
        return { ajusteCaloricoRecomendado, razao, consideracoesCiclo };
      }
    }
  }

  // Lógica de ajuste baseada em objetivo e progresso
  if (usuario.objetivo === "emagrecer") {
    if (progresso.tendenciaPeso === "estável" || progresso.tendenciaPeso === "subindo") {
      ajusteCaloricoRecomendado = usuario.sexo === "mulher" ? -100 : -150;
      razao = "Peso não está caindo. Redução suave de calorias.";
    } else if (progresso.variacaoPeso < -1.0) {
      ajusteCaloricoRecomendado = usuario.sexo === "mulher" ? 50 : 100;
      razao = "Perda muito rápida. Aumentar calorias para preservar massa muscular.";
    }
  } else if (usuario.objetivo === "ganhar massa") {
    if (progresso.tendenciaPeso === "estável" || progresso.tendenciaPeso === "descendo") {
      ajusteCaloricoRecomendado = usuario.sexo === "mulher" ? 100 : 150;
      razao = "Peso não está subindo. Aumentar calorias.";
    } else if (progresso.variacaoPeso > 0.8) {
      ajusteCaloricoRecomendado = usuario.sexo === "mulher" ? -50 : -100;
      razao = "Ganho muito rápido. Reduzir para minimizar gordura.";
    }
  }

  // Ajustes baseados em fome e energia
  if (progresso.mediaFome >= 4) {
    ajusteCaloricoRecomendado += 100;
    razao += " Fome alta: adicionar calorias.";
  }

  if (progresso.mediaEnergia <= 2) {
    ajusteCaloricoRecomendado += 100;
    razao += " Energia baixa: adicionar calorias.";
  }

  return { ajusteCaloricoRecomendado, razao, consideracoesCiclo };
}

// ====================================================================
// FORMATAÇÃO DE DADOS
// ====================================================================

export function formatarData(data: string): string {
  return new Date(data).toLocaleDateString("pt-BR");
}

export function formatarPeso(peso: number): string {
  return `${peso.toFixed(1)} kg`;
}

export function formatarCalorias(calorias: number): string {
  return `${calorias.toLocaleString("pt-BR")} kcal`;
}
