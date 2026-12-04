import { useState } from "react";
import { Search, ClipboardList } from "lucide-react";
import type { Tarefa } from "../lib/tipos";
import { ordenar, situacao } from "../lib/util";
import CartaoTarefa from "../components/CartaoTarefa";
import TabelaTarefas from "../components/TabelaTarefas";

type Props = {
  tarefas: Tarefa[];
  onToggle: (t: Tarefa) => void;
  onAbrir: (t: Tarefa) => void;
  onNova: () => void;
};

type Filtro = "abertas" | "hoje" | "atrasadas" | "concluidas" | "todas";

export default function Lista({ tarefas, onToggle, onAbrir, onNova }: Props) {
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState<Filtro>("abertas");

  const conta = (f: Filtro) => tarefas.filter((t) => passa(t, f)).length;
  const lista = ordenar(
    tarefas.filter((t) => {
      const q = busca.trim().toLowerCase();
      const texto = `${t.titulo} ${t.responsavel || ""} ${t.categoria || ""}`.toLowerCase();
      return passa(t, filtro) && (!q || texto.includes(q));
    })
  );

  const filtros: [Filtro, string][] = [
    ["abertas", "Abertas"],
    ["hoje", "Hoje"],
    ["atrasadas", "Atrasadas"],
    ["concluidas", "Concluídas"],
    ["todas", "Todas"],
  ];

  return (
    <section className="space-y-3">
      <div className="relative lg:max-w-md">
        <Search size={18} className="absolute left-3 top-3.5 text-slate-400" />
        <input
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar por tarefa, pessoa ou categoria"
          className="min-h-11 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-3 text-sm outline-none focus:border-blue-900"
        />
      </div>
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-wrap lg:px-0">
        {filtros.map(([f, nome]) => (
          <button
            key={f}
            onClick={() => setFiltro(f)}
            className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-medium ${filtro === f ? "bg-blue-900 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200"}`}
          >
            {nome} <span className="opacity-70">{conta(f)}</span>
          </button>
        ))}
      </div>

      {lista.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <ClipboardList className="mx-auto text-slate-400" size={32} />
          <p className="mt-2 font-medium text-slate-800">
            {tarefas.length === 0 ? "Nenhuma tarefa ainda" : "Nada por aqui com esse filtro"}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            {tarefas.length === 0 ? "Crie a primeira demanda e defina um prazo." : "Troque o filtro ou limpe a busca."}
          </p>
          {tarefas.length === 0 && (
            <button onClick={onNova} className="mt-4 min-h-11 rounded-xl bg-blue-900 px-5 text-sm font-semibold text-white">
              Criar tarefa
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="space-y-2 lg:hidden">
            {lista.map((t) => (
              <CartaoTarefa key={t.id} t={t} onToggle={onToggle} onAbrir={onAbrir} />
            ))}
          </div>
          <div className="hidden lg:block">
            <TabelaTarefas tarefas={lista} onToggle={onToggle} onAbrir={onAbrir} />
          </div>
        </>
      )}
    </section>
  );
}

function passa(t: Tarefa, f: Filtro) {
  const s = situacao(t);
  if (f === "todas") return true;
  if (f === "concluidas") return s === "concluida";
  if (f === "abertas") return s !== "concluida";
  if (f === "hoje") return s === "hoje";
  return s === "atrasada";
}
