import { useState } from "react";
import { X } from "lucide-react";
import type { DadosTarefa, Prioridade, Status, Tarefa } from "../lib/tipos";
import { NOME_PRIORIDADE, NOME_STATUS } from "../lib/util";

type Props = {
  tarefa: Tarefa | null;
  onSalvar: (d: DadosTarefa, id?: string) => Promise<boolean>;
  onApagar: (id: string) => Promise<boolean>;
  onFechar: () => void;
};

const campo = "mt-1 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-base outline-none focus:border-blue-900 focus:ring-2 focus:ring-blue-900/20";

export default function FormTarefa({ tarefa, onSalvar, onApagar, onFechar }: Props) {
  const [titulo, setTitulo] = useState(tarefa?.titulo || "");
  const [descricao, setDescricao] = useState(tarefa?.descricao || "");
  const [prazo, setPrazo] = useState(tarefa?.prazo || "");
  const [prioridade, setPrioridade] = useState<Prioridade>(tarefa?.prioridade || "media");
  const [status, setStatus] = useState<Status>(tarefa?.status || "a_fazer");
  const [responsavel, setResponsavel] = useState(tarefa?.responsavel || "");
  const [telefone, setTelefone] = useState(tarefa?.telefone || "");
  const [categoria, setCategoria] = useState(tarefa?.categoria || "");
  const [erros, setErros] = useState<Record<string, string>>({});
  const [salvando, setSalvando] = useState(false);
  const [confirmando, setConfirmando] = useState(false);

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (titulo.trim().length < 3) er.titulo = "Escreva um título com pelo menos 3 letras.";
    const dig = telefone.replace(/\D/g, "");
    if (telefone && (dig.length < 10 || dig.length > 11)) er.telefone = "Use DDD + número, ex.: (11) 99999-0000.";
    setErros(er);
    if (Object.keys(er).length) return;
    setSalvando(true);
    const ok = await onSalvar(
      {
        titulo: titulo.trim(),
        descricao: descricao.trim() || undefined,
        prazo: prazo || undefined,
        prioridade,
        status,
        responsavel: responsavel.trim() || undefined,
        telefone: dig || undefined,
        categoria: categoria.trim() || undefined,
        exemplo: false,
      },
      tarefa?.id
    );
    setSalvando(false);
    if (ok) onFechar();
  };

  const apagar = async () => {
    if (!tarefa) return;
    setSalvando(true);
    const ok = await onApagar(tarefa.id);
    setSalvando(false);
    if (ok) onFechar();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 sm:items-center" onClick={onFechar}>
      <form
        onSubmit={enviar}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-5 sm:rounded-3xl lg:max-w-2xl lg:p-7"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">{tarefa ? "Editar tarefa" : "Nova tarefa"}</h2>
          <button type="button" onClick={onFechar} aria-label="Fechar" className="flex h-11 w-11 items-center justify-center rounded-xl hover:bg-slate-100">
            <X size={20} />
          </button>
        </div>

        <label className="mt-2 block text-sm font-medium text-slate-700">
          Título
          <input className={campo} value={titulo} onChange={(e) => setTitulo(e.target.value)} placeholder="Ex.: Enviar proposta ao cliente" />
          {erros.titulo && <span className="text-xs text-red-600">{erros.titulo}</span>}
        </label>

        <label className="mt-3 block text-sm font-medium text-slate-700">
          Detalhes (opcional)
          <textarea className={campo + " py-2"} rows={2} value={descricao} onChange={(e) => setDescricao(e.target.value)} />
        </label>

        <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-3">
          <label className="block text-sm font-medium text-slate-700">
            Prazo
            <input type="date" className={campo} value={prazo} onChange={(e) => setPrazo(e.target.value)} />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Prioridade
            <select className={campo} value={prioridade} onChange={(e) => setPrioridade(e.target.value as Prioridade)}>
              {(Object.keys(NOME_PRIORIDADE) as Prioridade[]).map((p) => (
                <option key={p} value={p}>{NOME_PRIORIDADE[p]}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Situação
            <select className={campo} value={status} onChange={(e) => setStatus(e.target.value as Status)}>
              {(Object.keys(NOME_STATUS) as Status[]).map((s) => (
                <option key={s} value={s}>{NOME_STATUS[s]}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Categoria
            <input className={campo} value={categoria} onChange={(e) => setCategoria(e.target.value)} placeholder="Vendas, Financeiro..." />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Responsável
            <input className={campo} value={responsavel} onChange={(e) => setResponsavel(e.target.value)} />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            WhatsApp
            <input className={campo} inputMode="tel" value={telefone} onChange={(e) => setTelefone(e.target.value)} placeholder="(11) 99999-0000" />
          </label>
        </div>
        {erros.telefone && <p className="mt-1 text-xs text-red-600">{erros.telefone}</p>}

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <button disabled={salvando} className="min-h-11 flex-1 rounded-xl bg-blue-900 px-5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60">
            {salvando ? "Salvando..." : "Salvar"}
          </button>
          {tarefa && !confirmando && (
            <button type="button" onClick={() => setConfirmando(true)} className="min-h-11 rounded-xl px-4 text-sm font-medium text-red-600 hover:bg-red-50">
              Apagar
            </button>
          )}
          {tarefa && confirmando && (
            <button type="button" onClick={apagar} className="min-h-11 rounded-xl bg-red-600 px-4 text-sm font-semibold text-white">
              Confirmar: apagar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
