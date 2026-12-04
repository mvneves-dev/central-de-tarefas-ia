import { useState } from "react";
import { BarChart3, Columns3, ListChecks, Plus, Info, Plug } from "lucide-react";
import Logo from "./components/Logo";
import FormTarefa from "./components/FormTarefa";
import Lista from "./telas/Lista";
import Quadro from "./telas/Quadro";
import Painel from "./telas/Painel";
import Integracoes from "./telas/Integracoes";
import { useTarefas } from "./lib/useTarefas";
import type { Tarefa } from "./lib/tipos";

type Aba = "lista" | "quadro" | "painel" | "integracoes";

const abas: { id: Aba; nome: string; nomeMobile?: string; Icone: typeof ListChecks }[] = [
  { id: "lista", nome: "Tarefas", Icone: ListChecks },
  { id: "quadro", nome: "Quadro", Icone: Columns3 },
  { id: "painel", nome: "Painel", Icone: BarChart3 },
  { id: "integracoes", nome: "Integrações / API", nomeMobile: "API", Icone: Plug },
];

export default function App() {
  const { tarefas, carregando, erro, aviso, carregar, salvar, mudarStatus, remover, apagarExemplos } = useTarefas();
  const [aba, setAba] = useState<Aba>("lista");
  const [form, setForm] = useState<{ tarefa: Tarefa | null } | null>(null);

  const alternar = (t: Tarefa) => mudarStatus(t, t.status === "concluida" ? "a_fazer" : "concluida");
  const temExemplos = tarefas.some((t) => t.exemplo);
  const nomeAba = abas.find((a) => a.id === aba)?.nome;

  return (
    <div className="min-h-screen bg-slate-50 pb-24 text-slate-900 lg:pb-8" style={{ fontFamily: "'Space Grotesk', system-ui, -apple-system, 'Segoe UI', sans-serif" }}>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-slate-200 bg-white p-4 lg:flex">
        <div className="flex items-center gap-3 px-2 py-2">
          <Logo />
          <span className="text-base font-semibold leading-tight text-blue-900">Central de Tarefas IA</span>
        </div>
        <nav className="mt-6 space-y-1">
          {abas.map(({ id, nome, Icone }) => (
            <button
              key={id}
              onClick={() => setAba(id)}
              className={`flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-medium ${aba === id ? "bg-blue-50 text-blue-900" : "text-slate-500 hover:bg-slate-100"}`}
            >
              <Icone size={18} /> {nome}
            </button>
          ))}
        </nav>
      </aside>

      <div className="lg:pl-60">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-3 lg:max-w-none lg:px-8">
            <div className="lg:hidden">
              <Logo />
            </div>
            <h1 className="flex-1 text-base font-semibold text-blue-900 lg:hidden">Central de Tarefas IA</h1>
            <h2 className="hidden flex-1 text-lg font-semibold text-slate-900 lg:block">{nomeAba}</h2>
            <button
              onClick={() => setForm({ tarefa: null })}
              className={`min-h-11 items-center gap-1.5 rounded-xl bg-blue-900 px-4 text-sm font-semibold text-white hover:bg-blue-800 ${aba === "integracoes" ? "hidden" : "flex"}`}
            >
              <Plus size={18} /> <span className="hidden sm:inline">Nova tarefa</span>
              <span className="sm:hidden">Nova</span>
            </button>
          </div>
        </header>

        <main className="mx-auto max-w-4xl space-y-3 px-4 py-4 lg:max-w-7xl lg:px-8 lg:py-6">
          {temExemplos && (
            <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-blue-50 p-3 text-sm text-blue-900">
              <span className="flex-1">Estas são tarefas de exemplo para você conhecer o sistema.</span>
              <button onClick={apagarExemplos} className="min-h-11 rounded-xl bg-white px-4 font-medium ring-1 ring-blue-200">
                Apagar exemplos
              </button>
            </div>
          )}

          {aviso && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{aviso}</p>}

          {carregando ? (
            <p className="py-16 text-center text-sm text-slate-500">Carregando suas tarefas...</p>
          ) : erro ? (
            <div className="rounded-2xl bg-white p-8 text-center">
              <p className="text-sm text-red-700">{erro}</p>
              <button onClick={carregar} className="mt-3 min-h-11 rounded-xl bg-blue-900 px-5 text-sm font-semibold text-white">
                Tentar de novo
              </button>
            </div>
          ) : (
            <>
              {aba === "lista" && (
                <Lista tarefas={tarefas} onToggle={alternar} onAbrir={(t) => setForm({ tarefa: t })} onNova={() => setForm({ tarefa: null })} />
              )}
              {aba === "quadro" && <Quadro tarefas={tarefas} onMover={mudarStatus} onAbrir={(t) => setForm({ tarefa: t })} />}
              {aba === "painel" && <Painel tarefas={tarefas} />}
              {aba === "integracoes" && <Integracoes />}
            </>
          )}

          {aba !== "integracoes" && <p className="flex items-start gap-2 pt-2 text-xs text-slate-500">
            <Info size={14} className="mt-0.5 shrink-0" />
            Os lembretes não são enviados sozinhos. Use o botão verde do WhatsApp na tarefa: ele abre a conversa com a cobrança pronta e você só aperta enviar.
          </p>}
        </main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-slate-200 bg-white lg:hidden">
        {abas.map(({ id, nome, nomeMobile, Icone }) => (
          <button
            key={id}
            onClick={() => setAba(id)}
            className={`flex min-h-14 flex-col items-center justify-center gap-0.5 text-xs font-medium ${aba === id ? "text-blue-900" : "text-slate-400"}`}
          >
            <Icone size={20} /> {nomeMobile || nome}
          </button>
        ))}
      </nav>

      {form && <FormTarefa tarefa={form.tarefa} onSalvar={salvar} onApagar={remover} onFechar={() => setForm(null)} />}
    </div>
  );
}
