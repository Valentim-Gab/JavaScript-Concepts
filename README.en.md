<div align="center">

# JavaScript Concepts

[Português](README.md) | English

Short, commented examples of core JavaScript concepts, starting with **Promises**.

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

</div>

## About

A study and teaching project that explains JavaScript concepts with small examples that run directly in Node.js or the browser, with no dependencies. Each folder covers one concept.

## Contents

### Promises (`promises/`)

| Example | What it shows |
|---|---|
| `example1.js` | Creating a `Promise` with `resolve` and `reject`, and consuming it with `.then()` and `.catch()` |
| `example2.js` | The same function written with success and error callbacks, then converted to a Promise |
| `example3/` | Browser `fetch` consuming the JSONPlaceholder API, chaining `.then()` and building a list in the DOM |
| `example4.js` | Running in parallel with `Promise.all` and racing promises with `Promise.race` |

## Tech stack and what I practiced

| Technology | What I practiced |
|---|---|
| JavaScript (ES6+) | Promises, chaining, error handling, migrating callbacks to Promises |
| Fetch API + DOM | Async HTTP requests and rendering the result on the page |
| Node.js | Running the examples in the terminal |

## Getting started

```bash
node promises/example1.js
node promises/example2.js
node promises/example4.js
```

For `example3`, open `promises/example3/index.html` in the browser.

## Author

**Gabriel Valentim Xavier de Arruda**, Full Stack software developer and Tech Lead, focused on Frontend.

[![Portfolio](https://img.shields.io/badge/Portfolio-valentim.software-8B6CF0?style=flat-square)](https://valentim.software)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-valentim--gab-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/valentim-gab)
[![GitHub](https://img.shields.io/badge/GitHub-Valentim--Gab-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/Valentim-Gab)
