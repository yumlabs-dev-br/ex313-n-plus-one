const express = require('express');
const app = express();
app.use(express.json());

// Simula banco com posts e autores
const autores = [
  { id: 1, nome: 'Ana', email: 'ana@ex.com' },
  { id: 2, nome: 'Bruno', email: 'bruno@ex.com' },
];
const posts = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1, titulo: 'Post ' + (i + 1), autorId: (i % 2) + 1,
  conteudo: 'Conteúdo...', createdAt: new Date().toISOString(),
}));

let queryCount = 0;
// Simula função de banco que conta queries
function findAutor(id) {
  queryCount++;
  return autores.find(a => a.id === id);
}

// BUG: N+1 — 1 query para posts + 50 queries para autores
app.get('/posts', (req, res) => {
  queryCount = 0; // reset contador
  const postsComAutor = posts.map(post => ({
    ...post,
    autor: findAutor(post.autorId), // N queries!
  }));
  res.json({ data: postsComAutor, queryCount });
});

app.get('/query-count', (req, res) => res.json({ queryCount }));

app.listen(3000);
