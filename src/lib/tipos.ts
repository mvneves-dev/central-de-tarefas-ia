export type Status = "a_fazer" | "fazendo" | "concluida";
export type Prioridade = "baixa" | "media" | "alta";

export type Tarefa = {
  id: string;
  criado_em: string;
  atualizado_em: string;
  titulo: string;
  descricao?: string;
  prazo?: string;
  prioridade: Prioridade;
  status: Status;
  responsavel?: string;
  telefone?: string;
  categoria?: string;
  exemplo?: boolean;
};

export type DadosTarefa = Omit<Tarefa, "id" | "criado_em" | "atualizado_em">;
