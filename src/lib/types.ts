// ====================================================================
// TIPOS DO BANCO DE DADOS
// ====================================================================

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  sexo: 'homem' | 'mulher';
  data_nascimento: string;
  altura_cm: number;
  peso_atual_kg: number;
  objetivo: 'emagrecer' | 'ganhar massa' | 'recomposição' | 'manutenção';
  nivel_treino: 'iniciante' | 'intermediário' | 'avançado';
  data_ultima_menstruacao?: string | null;
  ciclo_duracao_dias?: number | null;
  data_criacao: string;
  created_at: string;
}

export interface CheckinSemanal {
  id: string;
  user_id: string;
  data_checkin: string;
  peso_atual_kg: number;
  fome_nivel: 1 | 2 | 3 | 4 | 5;
  energia_treino_nivel: 1 | 2 | 3 | 4 | 5;
  sono_nivel: 1 | 2 | 3 | 4 | 5;
  observacoes?: string | null;
  fase_ciclo?: 'folicular' | 'ovulacao' | 'lutea' | 'menstrual' | null;
  created_at: string;
}

export interface PlanoDieta {
  id: string;
  user_id: string;
  data_criacao: string;
  kcal_total: number;
  proteinas_g: number;
  carboidratos_g: number;
  gorduras_g: number;
  json_plano: DietaPlanJSON;
  ativo: boolean;
  created_at: string;
}

export interface PlanoTreino {
  id: string;
  user_id: string;
  data_criacao: string;
  objetivo: string;
  divisao: string;
  json_plano: TreinoPlanJSON;
  ativo: boolean;
  created_at: string;
}

export interface RefeicaoDiaria {
  id: string;
  user_id: string;
  data_hora: string;
  origem: 'foto' | 'manual';
  json_refeicao: RefeicaoJSON;
  kcal_total: number;
  proteina_total: number;
  carbo_total: number;
  gordura_total: number;
  created_at: string;
}

export interface LogCoach {
  id: string;
  user_id: string;
  data_hora: string;
  mensagem_usuario: string;
  resposta_coach_json: CoachRespostaJSON;
  created_at: string;
}

// ====================================================================
// TIPOS DE JSON (ESTRUTURAS COMPLEXAS)
// ====================================================================

export interface DietaPlanJSON {
  refeicoes: {
    nome: string;
    horario: string;
    alimentos: {
      nome: string;
      quantidade: string;
      kcal: number;
      proteina: number;
      carboidrato: number;
      gordura: number;
    }[];
  }[];
  observacoes?: string;
  ajustes_ciclo?: {
    fase: string;
    recomendacoes: string[];
  };
}

export interface TreinoPlanJSON {
  dias: {
    dia: string;
    foco: string;
    exercicios: {
      nome: string;
      series: number;
      repeticoes: string;
      descanso: string;
      observacoes?: string;
    }[];
  }[];
  observacoes?: string;
  progressao?: string;
}

export interface RefeicaoJSON {
  alimentos: {
    nome: string;
    quantidade: string;
    kcal: number;
    proteina: number;
    carboidrato: number;
    gordura: number;
  }[];
  foto_url?: string;
  observacoes?: string;
}

export interface CoachRespostaJSON {
  mensagem: string;
  tipo: 'motivacional' | 'tecnico' | 'ajuste' | 'feedback';
  recomendacoes?: string[];
  alertas?: string[];
  proximos_passos?: string[];
}

// ====================================================================
// TIPOS DO SUPABASE (GERADOS)
// ====================================================================

export interface Database {
  public: {
    Tables: {
      usuario: {
        Row: Usuario;
        Insert: Omit<Usuario, 'id' | 'data_criacao' | 'created_at'>;
        Update: Partial<Omit<Usuario, 'id' | 'data_criacao' | 'created_at'>>;
      };
      checkin_semanal: {
        Row: CheckinSemanal;
        Insert: Omit<CheckinSemanal, 'id' | 'created_at'>;
        Update: Partial<Omit<CheckinSemanal, 'id' | 'created_at'>>;
      };
      plano_dieta: {
        Row: PlanoDieta;
        Insert: Omit<PlanoDieta, 'id' | 'created_at'>;
        Update: Partial<Omit<PlanoDieta, 'id' | 'created_at'>>;
      };
      plano_treino: {
        Row: PlanoTreino;
        Insert: Omit<PlanoTreino, 'id' | 'created_at'>;
        Update: Partial<Omit<PlanoTreino, 'id' | 'created_at'>>;
      };
      refeicao_diaria: {
        Row: RefeicaoDiaria;
        Insert: Omit<RefeicaoDiaria, 'id' | 'created_at'>;
        Update: Partial<Omit<RefeicaoDiaria, 'id' | 'created_at'>>;
      };
      log_coach: {
        Row: LogCoach;
        Insert: Omit<LogCoach, 'id' | 'created_at'>;
        Update: Partial<Omit<LogCoach, 'id' | 'created_at'>>;
      };
    };
  };
}

// ====================================================================
// TIPOS DE FORMULÁRIOS E UI
// ====================================================================

export interface OnboardingFormData {
  nome: string;
  email: string;
  sexo: 'homem' | 'mulher';
  data_nascimento: string;
  altura_cm: number;
  peso_atual_kg: number;
  objetivo: 'emagrecer' | 'ganhar massa' | 'recomposição' | 'manutenção';
  nivel_treino: 'iniciante' | 'intermediário' | 'avançado';
  data_ultima_menstruacao?: string;
  ciclo_duracao_dias?: number;
}

export interface CheckinFormData {
  peso_atual_kg: number;
  fome_nivel: 1 | 2 | 3 | 4 | 5;
  energia_treino_nivel: 1 | 2 | 3 | 4 | 5;
  sono_nivel: 1 | 2 | 3 | 4 | 5;
  observacoes?: string;
}

export interface TreinoFormData {
  dias_disponiveis: number;
  equipamentos: string[];
  restricoes?: string;
  foco_especifico?: string;
}
