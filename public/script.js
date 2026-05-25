const catalogo = [
  {
    id: 1,
    titulo: "Cidade de Deus",
    tipo: "filme",
    ano: 2002,
    generos: ["drama"],
    nota: 9.3,
    assistido: true
  },
  {
    id: 2,
    titulo: "Tropa de Elite",
    tipo: "filme",
    ano: 2007,
    generos: ["ação"],
    nota: 9.1,
    assistido: true
  },
  {
    id: 3,
    titulo: "O Auto da Compadecida",
    tipo: "filme",
    ano: 2000,
    generos: ["comédia"],
    nota: 9.5,
    assistido: true
  },
  {
    id: 4,
    titulo: "Bacurau",
    tipo: "filme",
    ano: 2019,
    generos: ["suspense"],
    nota: 8.7,
    assistido: false
  },
  {
    id: 5,
    titulo: "Central do Brasil",
    tipo: "filme",
    ano: 1998,
    generos: ["drama"],
    nota: 8.9,
    assistido: true
  },
  {
    id: 6,
    titulo: "Minha Mãe é uma Peça",
    tipo: "filme",
    ano: 2013,
    generos: ["comédia"],
    nota: 8.4,
    assistido: false
  }
];
console.log("Catálogo completo:");
console.log(catalogo);

console.log("Título do primeiro filme:", catalogo[0].titulo);

console.log(
  "Ano do último filme:",
  catalogo[catalogo.length - 1].ano
);

console.log(
  "Gênero do terceiro filme:",
  catalogo[2].generos[0]
);
console.log("Lista de filmes:");

catalogo.forEach(filme => {
  console.log(
    `${filme.titulo} (${filme.ano}) - Nota ${filme.nota}`
  );
});

const titulosMaiusculos = catalogo.map(filme =>
  filme.titulo.toUpperCase()
);

console.log("Títulos em maiúsculo:");
console.log(titulosMaiusculos);

const naoAssistidos = catalogo.filter(
  filme => filme.assistido === false
);

console.log(
  "Quantidade de filmes não assistidos:",
  naoAssistidos.length
);

const notaAlta = catalogo.find(
  filme => filme.nota >= 9
);

console.log(
  "Primeiro filme com nota maior ou igual a 9:"
);

console.log(notaAlta);

const somaNotas = catalogo.reduce(
  (total, filme) => total + filme.nota,
  0
);

const mediaNotas = somaNotas / catalogo.length;

console.log(
  "Média geral das notas:",
  mediaNotas.toFixed(2)
);

const existeFilmeAntigo = catalogo.some(
  filme => filme.ano < 2000
);

console.log(
  "Existe filme antes de 2000?",
  existeFilmeAntigo
);

const todosTemGenero = catalogo.every(
  filme => filme.generos.length > 0
);

console.log(
  "Todos possuem gênero?",
  todosTemGenero
);

const ranking = [...catalogo]
  .sort((a, b) => b.nota - a.nota)
  .slice(0, 3);

document.getElementById("output").innerHTML = `
  <h2>Resumo do Catálogo</h2>

  <p><strong>Total de filmes:</strong> ${catalogo.length}</p>

  <p><strong>Filmes não assistidos:</strong> ${naoAssistidos.length}</p>

  <p><strong>Média das notas:</strong> ${mediaNotas.toFixed(2)}</p>

  <h3>Top 3 Filmes</h3>

  <ol>
    ${ranking
      .map(
        filme =>
          `<li>${filme.titulo} - Nota ${filme.nota}</li>`
      )
      .join("")}
  </ol>
`;