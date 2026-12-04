import { useEffect, useState } from "react";
import { ia, lerConfiguracaoApi, salvarConfiguracaoApi, type ConfiguracaoApi } from "../nucleo";

const PADRAO: ConfiguracaoApi = {
  apiKey: "",
  baseUrl: "https://api.openai.com/v1",
  model: "gpt-4o-mini",
};

function mensagemErro(erro: unknown): string {
  return erro instanceof Error ? erro.message : "Não foi possível concluir a operação.";
}

const campo = "mt-1 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-blue-900 focus:ring-2 focus:ring-blue-900/20";

export default function Integracoes() {
  const [config, setConfig] = useState(PADRAO);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [testando, setTestando] = useState(false);

  useEffect(() => {
    try {
      setConfig(lerConfiguracaoApi());
    } catch (falha) {
      setErro(mensagemErro(falha));
    }
  }, []);

  function salvar() {
    setErro("");
    setSucesso("");
    try {
      salvarConfiguracaoApi(config);
      setConfig(lerConfiguracaoApi());
      setSucesso("Configuração salva neste navegador.");
    } catch (falha) {
      setErro(mensagemErro(falha));
    }
  }

  async function testar() {
    setTestando(true);
    setErro("");
    setSucesso("");
    try {
      salvarConfiguracaoApi(config);
      const resposta = await ia.perguntar(
        "Responda apenas: Conexão estabelecida.",
        { systemPrompt: "Esta é uma verificação de conexão. Siga literalmente a instrução do usuário." },
      );
      setSucesso(`A API respondeu: ${resposta}`);
    } catch (falha) {
      setErro(mensagemErro(falha));
    } finally {
      setTestando(false);
    }
  }

  return (
    <section className="mx-auto max-w-4xl space-y-4">
      <header className="lg:hidden">
        <h2 className="text-xl font-semibold text-slate-900">Integrações / API</h2>
        <p className="mt-1 text-sm text-slate-500">Configure um provedor compatível com a API de chat da OpenAI. Esta tela permite testar a conexão; as tarefas continuam locais.</p>
      </header>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(16rem,1fr)]">
        <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4">
          <label className="block text-xs font-medium text-slate-600">
            Chave de API
            <input
              className={campo}
              type="password"
              autoComplete="new-password"
              spellCheck={false}
              value={config.apiKey}
              onChange={(e) => setConfig({ ...config, apiKey: e.target.value })}
              placeholder="sk-..."
            />
          </label>
          <label className="block text-xs font-medium text-slate-600">
            URL Base
            <input className={campo} type="url" value={config.baseUrl} onChange={(e) => setConfig({ ...config, baseUrl: e.target.value })} placeholder="https://api.openai.com/v1" />
          </label>
          <label className="block text-xs font-medium text-slate-600">
            Modelo
            <input className={campo} value={config.model} onChange={(e) => setConfig({ ...config, model: e.target.value })} placeholder="gpt-4o-mini" />
          </label>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={salvar} className="min-h-11 rounded-xl bg-blue-900 px-4 text-sm font-semibold text-white hover:bg-blue-800">Salvar configuração</button>
            <button type="button" onClick={testar} disabled={testando} className="min-h-11 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-50">
              {testando ? "Testando..." : "Testar conexão"}
            </button>
          </div>
          {erro && <p role="alert" className="text-sm text-red-700">{erro}</p>}
          {sucesso && <p role="status" className="text-sm text-emerald-700">{sucesso}</p>}
        </section>
        <div className="space-y-4">
          <aside className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            A chave salva no navegador fica acessível a quem usar este perfil. Não configure credenciais de produção em computadores compartilhados.
          </aside>
          <section className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
            <h3 className="mb-2 font-semibold text-slate-900">Provedores</h3>
            <p>Use URL e modelo compatíveis com <code>/v1/chat/completions</code>. OpenAI, Groq, OpenRouter e servidores locais como Ollama podem ser configurados.</p>
            <p className="mt-2">Para um servidor local sem chave, use um host como <code>localhost</code> ou <code>127.0.0.1</code>; o servidor precisa permitir chamadas do navegador.</p>
          </section>
          <section className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
            <h3 className="mb-2 font-semibold text-slate-900">Limites</h3>
            <p>Não há automação de tarefas nem envio automático de mensagens. O WhatsApp é aberto por um link para revisão e envio manual.</p>
          </section>
        </div>
      </div>
    </section>
  );
}
