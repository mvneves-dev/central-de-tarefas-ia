import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Status, Tarefa } from "../lib/tipos";
import { COR_PRIORIDADE, NOME_PRIORIDADE, NOME_STATUS, formatarData, ordenar, situacao } from "../lib/util";

type Props = {
  tarefas: Tarefa[];
  onMover: (t: Tarefa, s: Status) => void;
  onAbrir: (t: Tarefa) => void;
};

const ordem: Status[] = ["a_fazer", "fazendo", "concluida"];
const topo: Record<Status, string> = {
  a_fazer: "border-slate-400",
  fazendo: "border-blue-700",
  concluida: "border-emerald-500",
};

export default function Quadro({ tarefas, onMover, onAbrir }: Props) {
  return (
    <section className="grid gap-4 md:grid-cols-3">
      {ordem.map((st, i) => {
        const itens = ordenar(tarefas.filter((t) => t.status === st));
        return (
          <div key={st} className={`rounded-2xl border-t-4 bg-slate-100/70 p-3 ${topo[st]}`}>
            <h3 className="mb-2 flex items-center justify-between text-sm font-semibold text-slate-800">
              {NOME_STATUS[st]}
              <span className="rounded-full bg-white px-2 py-0.5 text-xs text-slate-500">{itens.length}</span>
            </h3>
            <div className="space-y-2">
              {itens.length === 0 && <p className="py-4 text-center text-xs text-slate-400">Nenhuma tarefa</p>}
              {itens.map((t) => (
                <div key={t.id} className="rounded-xl bg-white p-3 shadow-sm">
                  <button onClick={() => onAbrir(t)} className="block min-h-11 w-full text-left">
                    <p className="text-sm font-medium text-slate-900">{t.titulo}</p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5 text-xs">
                      <span className={`rounded-full px-2 py-0.5 ${COR_PRIORIDADE[t.prioridade]}`}>{NOME_PRIORIDADE[t.prioridade]}</span>
                      {t.prazo && (
                        <span className={`rounded-full px-2 py-0.5 ${situacao(t) === "atrasada" ? "bg-red-600 text-white" : "bg-slate-100 text-slate-600"}`}>
                          {formatarData(t.prazo)}
                        </span>
                      )}
                    </div>
                  </button>
                  <div className="mt-1 flex justify-between">
                    <button
                      disabled={i === 0}
                      onClick={() => onMover(t, ordem[i - 1])}
                      aria-label="Mover para a etapa anterior"
                      className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 disabled:opacity-20"
                    >
                      <ArrowLeft size={18} />
                    </button>
                    <button
                      disabled={i === 2}
                      onClick={() => onMover(t, ordem[i + 1])}
                      aria-label="Mover para a próxima etapa"
                      className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 disabled:opacity-20"
                    >
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
