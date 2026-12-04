import { Check, MessageCircle } from "lucide-react";
import type { Tarefa } from "../lib/tipos";
import { COR_PRIORIDADE, NOME_PRIORIDADE, NOME_STATUS, formatarData, linkWhats, situacao } from "../lib/util";

type Props = {
  tarefas: Tarefa[];
  onToggle: (t: Tarefa) => void;
  onAbrir: (t: Tarefa) => void;
};

export default function TabelaTarefas({ tarefas, onToggle, onAbrir }: Props) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
          <tr>
            <th className="w-14 px-3 py-3"></th>
            <th className="px-3 py-3 font-medium">Tarefa</th>
            <th className="px-3 py-3 font-medium">Prazo</th>
            <th className="px-3 py-3 font-medium">Prioridade</th>
            <th className="px-3 py-3 font-medium">Situação</th>
            <th className="px-3 py-3 font-medium">Categoria</th>
            <th className="px-3 py-3 font-medium">Responsável</th>
            <th className="w-14 px-3 py-3"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {tarefas.map((t) => {
            const sit = situacao(t);
            const feita = t.status === "concluida";
            const whats = !feita ? linkWhats(t) : null;
            const corPrazo = sit === "atrasada" ? "font-semibold text-red-600" : sit === "hoje" ? "font-semibold text-amber-600" : "text-slate-600";
            return (
              <tr key={t.id} className="hover:bg-slate-50">
                <td className="px-3 py-1">
                  <button
                    onClick={() => onToggle(t)}
                    aria-label={feita ? "Reabrir tarefa" : "Concluir tarefa"}
                    className="flex h-11 w-11 items-center justify-center"
                  >
                    <span className={`flex h-6 w-6 items-center justify-center rounded-full border-2 ${feita ? "border-emerald-500 bg-emerald-500 text-white" : "border-slate-300"}`}>
                      {feita && <Check size={14} strokeWidth={3} />}
                    </span>
                  </button>
                </td>
                <td className="px-3 py-1">
                  <button onClick={() => onAbrir(t)} className={`min-h-11 text-left font-medium hover:underline ${feita ? "text-slate-400 line-through" : "text-slate-900"}`}>
                    {t.titulo}
                  </button>
                </td>
                <td className={`whitespace-nowrap px-3 py-1 ${corPrazo}`}>
                  {t.prazo ? (sit === "atrasada" ? `Atrasada · ${formatarData(t.prazo)}` : sit === "hoje" ? "Vence hoje" : formatarData(t.prazo)) : ""}
                </td>
                <td className="px-3 py-1">
                  <span className={`rounded-full px-2 py-0.5 text-xs ${COR_PRIORIDADE[t.prioridade]}`}>{NOME_PRIORIDADE[t.prioridade]}</span>
                </td>
                <td className="px-3 py-1 text-slate-600">{NOME_STATUS[t.status]}</td>
                <td className="px-3 py-1">
                  {t.categoria && <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs text-blue-900">{t.categoria}</span>}
                </td>
                <td className="px-3 py-1 text-slate-600">{t.responsavel}</td>
                <td className="px-3 py-1">
                  {whats && (
                    <a
                      href={whats}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Cobrar no WhatsApp"
                      title="Cobrar no WhatsApp"
                      className="flex h-11 w-11 items-center justify-center rounded-xl text-emerald-600 hover:bg-emerald-50"
                    >
                      <MessageCircle size={20} />
                    </a>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
