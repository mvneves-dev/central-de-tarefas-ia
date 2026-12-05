# Central de Tarefas

> **Aplicação online:** [https://mvneves-dev.github.io/central-de-tarefas-ia/](https://mvneves-dev.github.io/central-de-tarefas-ia/)

Organize demandas, responsáveis e prazos em um painel local com visões de lista, quadro e indicadores — sem depender de um backend para manter os registros.

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6.3-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4.19-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-CDN-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

## O problema e a solução

Em equipes pequenas, tarefas e prazos acabam espalhados por mensagens, planilhas e anotações. Fica difícil identificar o que está atrasado, quem está responsável e o que precisa ser feito hoje.

A Central reúne cada demanda com título, detalhes, prazo, prioridade, situação, categoria, responsável e telefone. A mesma coleção pode ser acompanhada em lista filtrável, quadro por etapa ou painel com indicadores e gráficos. Links de WhatsApp podem preparar lembretes, mas a pessoa revisa e envia a mensagem manualmente. Os dados permanecem no navegador; não há contas, sincronização remota ou automação de mensagens.

## Arquitetura e decisões técnicas

- **Local-first:** `src/nucleo.ts` implementa coleções no `localStorage` sob um prefixo exclusivo do projeto. `src/lib/useTarefas.ts` atualiza a interface após alterações em outras abas por meio de `StorageEvent`.
- **Domínio separado da apresentação:** `src/lib/` concentra a modelagem e funções de datas, situação, ordenação e geração de links; `src/telas/` contém lista, quadro, painel e configurações de API; `src/components/` agrupa formulário, cartões, tabela e marca visual.
- **Tipos de domínio:** `src/lib/tipos.ts` modela `Tarefa`, `Status`, `Prioridade` e os dados aceitos pelo formulário.
- **Integração de IA opcional:** a camada `ia.perguntar` usa `fetch` com o formato `/v1/chat/completions`. A tela Integrações / API configura chave, URL Base e modelo, e permite testar a conexão. A IA não cria ou atualiza tarefas e não participa dos fluxos cotidianos.
- **Mensagens explícitas:** links `wa.me` abrem uma conversa pré-preenchida. O aplicativo não confirma envio nem envia lembretes em segundo plano.
- **Limite operacional:** o armazenamento é local ao perfil e origem do navegador; não substitui backup, autenticação ou colaboração entre dispositivos.

### Diagrama de arquitetura

```mermaid
flowchart LR
  UI["Interface React<br/>App e componentes"]
  Telas["Lista · Quadro · Painel<br/>Integrações / API"]
  Dominio["Tipos e utilitários<br/>src/lib/"]
  Store[("localStorage<br/>tarefas e configurações")]
  Sync["StorageEvent<br/>atualização entre abas"]
  LLM["API de chat compatível<br/>/v1/chat/completions"]
  WhatsApp["wa.me<br/>mensagem revisada pelo usuário"]

  UI --> Telas --> Dominio
  Dominio <--> Store
  Store --> Sync --> Dominio
  Telas -->|"teste iniciado pelo usuário"| LLM
  Telas -->|"abrir rascunho"| WhatsApp
```

## Funcionalidades e fluxos principais

| Módulo | O que entrega |
|---|---|
| Tarefas / Lista | Cadastro, edição, conclusão, busca por título/pessoa/categoria e filtros de abertas, hoje, atrasadas, concluídas ou todas. |
| Quadro | Agrupa tarefas em A fazer, Fazendo e Concluída; ações movem cada tarefa entre etapas. |
| Painel | Mostra total, vencimentos do dia, atrasos e percentual concluído, além de gráficos por situação e prioridade. |
| Formulário | Registra detalhes, prazo, prioridade, situação, categoria, responsável e telefone, com validação antes de salvar. |
| Lembrete WhatsApp | Cria uma mensagem com título e prazo e abre `wa.me`; o usuário precisa revisar e enviar. |
| Exemplos | Na primeira abertura, cria tarefas demonstrativas que podem ser removidas sem apagar tarefas próprias. |
| Integrações / API | Salva chave, URL Base e modelo no navegador e testa um provedor compatível com OpenAI; nenhum fluxo de tarefa depende desse provedor. |

## Stack tecnológica

| Tecnologia | Versão / papel | Justificativa |
|---|---|---|
| React | 18.3.1 | Componentes e estado da aplicação. |
| TypeScript | 5.6.3 | Modelagem das tarefas e contratos entre telas. |
| Vite | 5.4.19 | Desenvolvimento e build estático. |
| Tailwind CSS | CDN | Classes utilitárias carregadas no `index.html`; não é dependência npm deste projeto. |
| lucide-react | 0.462.0 | Ícones da interface. |
| Recharts | 2.15.4 | Gráficos do painel. |
| date-fns | 3.6.0 | Cálculo e formatação de datas. |
| localStorage / StorageEvent | APIs do navegador | Persistência local e atualização entre abas. |
| Fetch API | API do navegador | Chamada opcional para teste de um provedor de chat. |

## Estrutura do projeto

```text
src/
├── App.tsx
├── main.tsx
├── nucleo.ts                 # persistência local e adaptador HTTP de chat
├── vite-env.d.ts
├── components/
│   ├── CartaoTarefa.tsx
│   ├── FormTarefa.tsx
│   ├── Logo.tsx
│   └── TabelaTarefas.tsx
├── lib/
│   ├── tipos.ts
│   ├── useTarefas.ts
│   └── util.ts
└── telas/
    ├── Integracoes.tsx
    ├── Lista.tsx
    ├── Painel.tsx
    └── Quadro.tsx
```

## Como executar localmente

Requer Node.js compatível com Vite 5 e npm.

```powershell
git clone <URL_DO_REPOSITORIO>
Set-Location central-de-tarefas-ia
npm install
```

Para configurar um provedor, use **Integrações / API** na aplicação. Opcionalmente, copie o exemplo para `.env` no PowerShell:

```powershell
Copy-Item .env.example .env
```

Exemplo Groq (substitua o modelo por um disponível na sua conta):

```dotenv
VITE_OPENAI_API_KEY=sua_chave
VITE_OPENAI_BASE_URL=https://api.groq.com/openai/v1
VITE_OPENAI_MODEL=seu-modelo-disponivel
```

Exemplo de endpoint local compatível no Ollama:

```dotenv
VITE_OPENAI_API_KEY=
VITE_OPENAI_BASE_URL=http://localhost:11434/v1
VITE_OPENAI_MODEL=llama3.2
```

Variáveis `VITE_*` são incluídas no código enviado ao navegador. Não use essas variáveis como segredo em produção. Uma configuração salva na interface prevalece sobre os valores de ambiente.

```powershell
npm run dev
npm run build
npx tsc --noEmit
```

Os registros antigos que estejam em outro espaço de armazenamento não são migrados automaticamente. O estilo Tailwind é carregado por CDN, conforme `index.html`.

## Evolução e escalabilidade

1. **Testes de domínio:** adicionar Vitest para as regras de situação por prazo, filtros, ordenação e criação/edição de tarefas.
2. **Persistência substituível:** definir uma interface de repositório, com exportação/importação e possível migração para IndexedDB ou backend autenticado.
3. **Colaboração e notificações:** introduzir autenticação, permissões e um serviço de notificações somente se houver necessidade de sincronização e envio real; manter confirmação explícita para mensagens externas.
4. **CI/CD:** automatizar typecheck, testes, build e deploy com ambientes separados e segredos mantidos no servidor.
