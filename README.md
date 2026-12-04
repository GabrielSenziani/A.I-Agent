# AI Agent — Function Calling

Projeto desenvolvido para estudar os fundamentos de aplicações com agentes de Inteligência Artificial, utilizando TypeScript e a API do Google Gemini.

## Objetivo

Compreender como um modelo de IA pode identificar a necessidade de utilizar ferramentas externas, solicitar sua execução e utilizar os resultados para construir respostas ao usuário.

O projeto explora a separação de responsabilidades entre o modelo de IA e o backend.

## Tecnologias

- TypeScript
- Node.js
- Google Gemini API (`@google/genai`)
- Zod
- dotenv
- tsx

## Funcionamento

O fluxo principal funciona da seguinte maneira:

1. O usuário envia uma solicitação.
2. O Gemini interpreta a solicitação e identifica se precisa utilizar uma ferramenta.
3. O modelo retorna uma chamada de ferramenta com seus argumentos.
4. O backend verifica a existência, autorização e validade dos argumentos.
5. A ferramenta é executada pelo backend.
6. O resultado é enviado de volta ao Gemini.
7. O modelo utiliza o resultado para formular uma resposta ao usuário.

## Estrutura do projeto

```text
src/
├── index.ts
└── tools/
    ├── calculator.ts
    ├── registry.ts
    └── schemas.ts
```

## Executando o projeto

Instale as dependências:

```bash
npm install
```

Configure as variáveis de ambiente em um arquivo `.env`:

```env
GEMINI_API_KEY=sua_chave
GEMINI_MODEL=seu_modelo
```

Inicie a aplicação:

```bash
npm run dev
```

## Aprendizados

- Integração com modelos de linguagem via API.
- Funcionamento do Function Calling.
- Validação de dados em runtime com Zod.
- Registro e execução de ferramentas.
- Separação de responsabilidades entre IA e backend.
- Gerenciamento do histórico de mensagens.
- Tratamento de erros e controle de autorização.

---

Projeto desenvolvido com finalidade educacional.
