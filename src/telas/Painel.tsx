import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Prioridade, Status, Tarefa } from "../lib/tipos";
import { NOME_PRIORIDADE, NOME_STATUS, situacao } from "../lib/util";

const COR_STATUS: Record<Status, string> = { a_fazer: "#94a3b8", fazendo: "#1e3a8a", concluida: "#10b981" };
const COR_PRIO: Record<Prioridade, string> = { baixa: "#94a3b8", media: "#f59e0b", alta: "#dc2626" };

function Numero({ titulo, valor, cor }: { titulo: string; valor: string | number; cor?: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <p className="text-xs text-slate-500">{titulo}</p>
      <p className={`mt-1 text-2xl font-semibold ${cor || "text-slate-900"}`}>{valor}</p>
    </div>
  );
}

export default function Painel({ tarefas }: { tarefas: Tarefa[] }) {
  const total = tarefas.length;
  const feitas = tarefas.filter((t) => t.status === "concluida").length;
  const atrasadas = tarefas.filter((t) => situacao(t) === "atrasada").length;
  const hoje = tarefas.filter((t) => situacao(t) === "hoje").length;
  const taxa = total ? Math.round((feitas / total) * 100) : 0;

  const porStatus = (Object.keys(NOME_STATUS) as Status[]).map((s) => ({
    nome: NOME_STATUS[s],
    valor: tarefas.filter((t) => t.status === s).length,
    cor: COR_STATUS[s],
  }));

  const abertas = tarefas.filter((t) => t.status !== "concluida");
  const porPrio = (Object.keys(NOME_PRIORIDADE) as Prioridade[])
    .map((p) => ({ nome: NOME_PRIORIDADE[p], valor: abertas.filter((t) => t.prioridade === p).length, cor: COR_PRIO[p] }))
    .filter((x) => x.valor > 0);

  if (total === 0) {
    return <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">Crie tarefas para ver o painel.</p>;
  }

  return (
    <section className="space-y-4">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Numero titulo="Total de tarefas" valor={total} />
        <Numero titulo="Vencem hoje" valor={hoje} cor="text-amber-600" />
        <Numero titulo="Atrasadas" valor={atrasadas} cor={atrasadas ? "text-red-600" : undefined} />
        <Numero titulo="Concluídas" valor={`${taxa}%`} cor="text-emerald-600" />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <h3 className="mb-2 text-sm font-semibold text-slate-800">Tarefas por situação</h3>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={porStatus}>
                <XAxis dataKey="nome" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} width={24} tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: "#f1f5f9" }} />
                <Bar dataKey="valor" name="Tarefas" radius={[8, 8, 0, 0]}>
                  {porStatus.map((d) => (
                    <Cell key={d.nome} fill={d.cor} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <h3 className="mb-2 text-sm font-semibold text-slate-800">Abertas por prioridade</h3>
          {porPrio.length === 0 ? (
            <p className="py-16 text-center text-sm text-slate-400">Nenhuma tarefa aberta. Bom trabalho!</p>
          ) : (
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={porPrio} dataKey="valor" nameKey="nome" innerRadius={45} outerRadius={75} paddingAngle={2} label>
                    {porPrio.map((d) => (
                      <Cell key={d.nome} fill={d.cor} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
