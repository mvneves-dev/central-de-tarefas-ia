import { useCallback, useEffect, useRef, useState } from "react";
import { addDays, format } from "date-fns";
import { db } from "../nucleo";
import type { DadosTarefa, Status, Tarefa } from "./tipos";

const colecao = db.colecao<Tarefa>("tarefas");
type MarcaConfig = { id: string; criado_em: string; atualizado_em: string; chave: string };
const config = db.colecao<MarcaConfig>("config");

function exemplos(): DadosTarefa[] {
  const d = (n: number) => format(addDays(new Date(), n), "yyyy-MM-dd");
  const base = { exemplo: true };
  return [
    { ...base, titulo: "Enviar orçamento para a Padaria Estrela", descricao: "Cliente pediu valores de 3 opções.", prazo: d(-2), prioridade: "alta", status: "a_fazer", responsavel: "Camila Souza", telefone: "11999990001", categoria: "Vendas" },
    { ...base, titulo: "Responder mensagens do Instagram", prazo: d(0), prioridade: "media", status: "fazendo", responsavel: "Rafael Lima", telefone: "11999990002", categoria: "Marketing" },
    { ...base, titulo: "Conferir estoque da semana", prazo: d(0), prioridade: "alta", status: "a_fazer", responsavel: "Camila Souza", telefone: "11999990001", categoria: "Operação" },
    { ...base, titulo: "Fechar o caixa do mês", prazo: d(3), prioridade: "media", status: "a_fazer", categoria: "Financeiro" },
    { ...base, titulo: "Gravar vídeo de divulgação", prazo: d(5), prioridade: "baixa", status: "fazendo", responsavel: "Rafael Lima", telefone: "11999990002", categoria: "Marketing" },
    { ...base, titulo: "Atualizar lista de preços", prazo: d(-1), prioridade: "baixa", status: "concluida", categoria: "Vendas" },
    { ...base, titulo: "Agendar reunião com fornecedor", prazo: d(7), prioridade: "media", status: "a_fazer", categoria: "Operação" },
  ];
}

export function useTarefas() {
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [aviso, setAviso] = useState("");
  const iniciou = useRef(false);

  const carregar = useCallback(async () => {
    setErro("");
    try {
      setTarefas(await colecao.listar());
    } catch (falha) {
      setErro(falha instanceof Error ? falha.message : "Não consegui carregar as tarefas do armazenamento local.");
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => db.observar(() => { void carregar(); }, "tarefas"), [carregar]);

  useEffect(() => {
    if (iniciou.current) return;
    iniciou.current = true;
    (async () => {
      let falhaInicial: string | null = null;
      try {
        const [lista, marcas] = await Promise.all([colecao.listar(), config.listar()]);
        const jaSemeadas = marcas.some((c) => c.chave === "tarefas_semeadas");
        if (lista.length === 0 && !jaSemeadas) {
          for (const e of exemplos()) await colecao.criar(e);
        }
        if (!jaSemeadas) await config.criar({ chave: "tarefas_semeadas" });
      } catch (falha) {
        falhaInicial = falha instanceof Error ? falha.message : "Erro desconhecido.";
      }
      await carregar();
      if (falhaInicial) setAviso(`Não foi possível preparar todos os dados de exemplo: ${falhaInicial}`);
    })();
  }, [carregar]);

  const falhou = (msg: string) => {
    setAviso(msg);
    setTimeout(() => setAviso(""), 5000);
  };

  const salvar = async (dados: DadosTarefa, id?: string) => {
    try {
      if (id) await colecao.atualizar(id, { ...dados, exemplo: false });
      else await colecao.criar({ ...dados, exemplo: false });
      await carregar();
      return true;
    } catch {
      falhou("Não foi possível salvar. Tente de novo.");
      return false;
    }
  };

  const mudarStatus = async (t: Tarefa, status: Status) => {
    setTarefas((l) => l.map((x) => (x.id === t.id ? { ...x, status, exemplo: false } : x)));
    try {
      await colecao.atualizar(t.id, { status, exemplo: false });
    } catch {
      falhou("Não foi possível atualizar a tarefa.");
      carregar();
    }
  };

  const remover = async (id: string) => {
    try {
      await colecao.remover(id);
      await carregar();
      return true;
    } catch {
      falhou("Não foi possível apagar.");
      return false;
    }
  };

  const apagarExemplos = async () => {
    try {
      for (const t of tarefas.filter((x) => x.exemplo)) await colecao.remover(t.id);
    } catch {
      falhou("Não consegui apagar todos os exemplos.");
    }
    await carregar();
  };

  return { tarefas, carregando, erro, aviso, carregar, salvar, mudarStatus, remover, apagarExemplos };
}
