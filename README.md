<div align="center">

# JavaScript Concepts

Português | [English](README.en.md)

Exemplos curtos e comentados de conceitos fundamentais de JavaScript, começando por **Promises**.

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

</div>

## Sobre

Projeto de estudo e de apoio para explicar conceitos de JavaScript com exemplos pequenos, que rodam direto no Node.js ou no navegador, sem dependências. Cada pasta reúne um conceito.

## Conteúdo

### Promises (`promises/`)

| Exemplo | O que mostra |
|---|---|
| `example1.js` | Criação de uma `Promise` com `resolve` e `reject`, e consumo com `.then()` e `.catch()` |
| `example2.js` | A mesma função escrita com callbacks de sucesso e erro e depois convertida para Promise |
| `example3/` | `fetch` no navegador consumindo a API JSONPlaceholder, encadeando `.then()` e montando uma lista no DOM |
| `example4.js` | Execução em paralelo com `Promise.all` e corrida entre promises com `Promise.race` |

## Tecnologias e o que pratiquei

| Tecnologia | O que pratiquei |
|---|---|
| JavaScript (ES6+) | Promises, encadeamento, tratamento de erros, migração de callbacks para Promises |
| Fetch API + DOM | Requisição HTTP assíncrona e renderização do resultado na página |
| Node.js | Execução dos exemplos no terminal |

## Como executar

```bash
node promises/example1.js
node promises/example2.js
node promises/example4.js
```

Para o `example3`, abra `promises/example3/index.html` no navegador.

## Autor

**Gabriel Valentim Xavier de Arruda**, desenvolvedor de software Full Stack e Tech Lead, com foco em Frontend.

[![Portfólio](https://img.shields.io/badge/Portfólio-valentim.software-8B6CF0?style=flat-square)](https://valentim.software)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-valentim--gab-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/valentim-gab)
[![GitHub](https://img.shields.io/badge/GitHub-Valentim--Gab-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/Valentim-Gab)
