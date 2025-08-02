# cli-gpt-helper

Um projeto simples de linha de comando (CLI) com Node.js usando a API do ChatGPT para:

- Geração de ideias criativas
- Sumarização de texto
- Tradução de texto
- Análise de sentimento

## Como usar

1. Clone o repositório
2. Instale as dependências:

```bash
npm install
```

3. Crie o arquivo `.env` com sua chave da OpenAI:

```bash
cp .env.example .env
```

4. Execute comandos:

```bash
node index.js ideia "educação e IA"
node index.js resumo "texto longo..."
node index.js traduzir "Hello, how are you?"
node index.js sentimento "Estou muito animado com este projeto!"
```

## Dependências
- node-fetch
- dotenv
- yargs

## Aviso de uso
A API da OpenAI tem custos por requisição. Use com moderação durante o aprendizado.