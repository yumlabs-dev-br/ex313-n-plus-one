# Resolver N+1 em Endpoint de Posts com Autores

## Objetivo

Endpoint GET /posts faz 1 query para posts + 1 query por post para buscar o autor. Com 50 posts = 51 queries. Resolva com JOIN/include e adicione teste de contagem de queries.

## Como resolver

1. Leia os comentários `// BUG:` ou `// TODO:` no código
2. Corrija os problemas identificados
3. Teste com `npm start`
4. Faça commit e push da solução

## Teste local

```bash
npm install
npm start
```
