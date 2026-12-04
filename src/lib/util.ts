import { format } from "date-fns";
import type { Prioridade, Status, Tarefa } from "./tipos";

export const NOME_STATUS: Record<Status, string> = {
  a_fazer: "A fazer",
  fazendo: "Fazendo",
  concluida: "Concluída",
};

export const NOME_PRIORIDADE: Record<Prioridade, string> = {
  baixa: "Baixa",
  media: "Média",
  alta: "Alta",
};

export const COR_PRIORIDADE: Record<Prioridade, string> = {
  baixa: "bg-slate-100 text-slate-600",
  media: "bg-amber-100 text-amber-700",
  alta: "bg-red-100 text-red-700",
};

export function hojeISO() {
  return format(new Date(), "yyyy-MM-dd");
}

export function formatarData(iso?: string) {
  if (!iso) return "";
  const [a, m, d] = iso.split("-");
  return `${d}/${m}/${a}`;
}

export type Situacao = "concluida" | "sem" | "atrasada" | "hoje" | "futura";

export function situacao(t: Tarefa): Situacao {
  if (t.status === "concluida") return "concluida";
  if (!t.prazo) return "sem";
  const h = hojeISO();
  if (t.prazo < h) return "atrasada";
  if (t.prazo === h) return "hoje";
  return "futura";
}

export function linkWhats(t: Tarefa) {
  const n = (t.telefone || "").replace(/\D/g, "");
  if (n.length < 10) return null;
  const numero = n.length <= 11 ? "55" + n : n;
  const nome = t.responsavel ? t.responsavel.split(" ")[0] : "";
  const prazo = t.prazo ? ` O prazo é ${formatarData(t.prazo)}.` : "";
  const msg = `Oi${nome ? ", " + nome : ""}! Passando para saber como está a tarefa "${t.titulo}".${prazo} Consegue me dar um retorno?`;
  return `https://wa.me/${numero}?text=${encodeURIComponent(msg)}`;
}

export function ordenar(lista: Tarefa[]) {
  return [...lista].sort((a, b) => {
    const fa = a.status === "concluida" ? 1 : 0;
    const fb = b.status === "concluida" ? 1 : 0;
    if (fa !== fb) return fa - fb;
    return (a.prazo || "9999").localeCompare(b.prazo || "9999");
  });
}
