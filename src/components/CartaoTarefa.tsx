import { Check, MessageCircle, Calendar, User } from "lucide-react";
import type { Tarefa } from "../lib/tipos";
import { COR_PRIORIDADE, NOME_PRIORIDADE, formatarData, linkWhats, situacao } from "../lib/util";

type Props = {
  t: Tarefa;
  onToggle: (t: Tarefa) => void;
  onAbrir: (t: Tarefa) => void;
};

const COR_PRAZO: Record<string, string> = {
  atrasada: "bg-red-600 text-white",
  hoje: "bg-amber-500 text-white",
  futura: "bg-slate-100 text-slate-600",
  sem: "",
  concluida: "bg-emerald-100 text-emerald-700",
};

export default function CartaoTarefa({ t, onToggle, onAbrir }: Props) {
  const sit = situacao(t);
  const feita = t.status === "concluida";
  const whats = !feita ? linkWhats(t) : null;
  const textoPrazo = sit === "atrasada" ? `Atrasada · ${formatarData(t.prazo)}` : sit === "hoje" ? "Vence hoje" : formatarData(t.prazo);

  return (
    <div className="flex items-start gap-1 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
      <button
        onClick={() => onToggle(t)}
        aria-label={feita ? "Reabrir tarefa" : "Concluir tarefa"}
        className="flex h-11 w-11 shrink-0 items-center justify-center"
      >
        <span className={`flex h-6 w-6 items-center justify-center rounded-full border-2 ${feita ? "border-emerald-500 bg-emerald-500 text-white" : "border-slate-300"}`}>
          {feita && <Check size={14} strokeWidth={3} />}
        </span>
      </button>
      <button onClick={() => onAbrir(t)} className="min-h-11 min-w-0 flex-1 py-1 text-left">
        <p className={`text-sm font-medium ${feita ? "text-slate-400 line-through" : "text-slate-900"}`}>{t.titulo}</p>
        <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs">
          {t.prazo && (
            <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 ${COR_PRAZO[sit]}`}>
              <Calendar size={11} /> {textoPrazo}
            </span>
          )}
          <span className={`rounded-full px-2 py-0.5 ${COR_PRIORIDADE[t.prioridade]}`}>{NOME_PRIORIDADE[t.prioridade]}</span>
          {t.categoria && <span className="rounded-full bg-blue-50 px-2 py-0.5 text-blue-900">{t.categoria}</span>}
          {t.responsavel && (
            <span className="inline-flex items-center gap-1 text-slate-500">
              <User size={11} /> {t.responsavel}
            </span>
          )}
        </div>
      </button>
      {whats && (
        <a
          href={whats}
          target="_blank"
          rel="noreferrer"
          aria-label="Cobrar no WhatsApp"
          title="Cobrar no WhatsApp"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-emerald-600 hover:bg-emerald-50"
        >
          <MessageCircle size={20} />
        </a>
      )}
    </div>
  );
}
