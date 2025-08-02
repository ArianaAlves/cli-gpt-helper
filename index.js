#!/usr/bin/env node
import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';
import { callChatGPT } from './openai.js';

import ideaPrompt from './prompts/idea.js';
import summarizePrompt from './prompts/summarize.js';
import translatePrompt from './prompts/translate.js';
import sentimentPrompt from './prompts/sentiment.js';

const argv = yargs(hideBin(process.argv))
  .command('ideia <topico>', 'Gera ideias criativas', {}, async (args) => {
    const prompt = ideaPrompt(args.topico);
    const resposta = await callChatGPT(prompt);
    console.log(resposta);
  })
  .command('resumo <texto>', 'Resume um texto', {}, async (args) => {
    const prompt = summarizePrompt(args.texto);
    const resposta = await callChatGPT(prompt);
    console.log(resposta);
  })
  .command('traduzir <texto>', 'Traduz um texto para PT-BR', {}, async (args) => {
    const prompt = translatePrompt(args.texto);
    const resposta = await callChatGPT(prompt);
    console.log(resposta);
  })
  .command('sentimento <texto>', 'Analisa o sentimento do texto', {}, async (args) => {
    const prompt = sentimentPrompt(args.texto);
    const resposta = await callChatGPT(prompt);
    console.log(resposta);
  })
  .demandCommand()
  .help()
  .argv;