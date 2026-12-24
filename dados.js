// SÓ ESTE ARQUIVO PRECISA SER EDITADO.
// Itens e skills: coloque o código (ID) do Divine Pride. Os códigos abaixo são exemplos.
// [código, "sua observação"]  — a observação é opcional.
const GUIA = {
  titulo: "Guia do Cavaleiro",
  resumo: "Do primeiro nível ao endgame: fases, habilidades e equipamentos.",
  creditos: "Escreva aqui as fontes e os autores que ajudaram no guia.",
  builds: [
    {
      nome: "Cavaleiro Rúnico",
      sobre: "Descreva o estilo da build e para quem ela serve.",
      fases: [
        { nome: "Espadachim", nivel: "Nível inicial", texto: "Como upar nesta fase.",
          dicas: ["Primeira dica", "Segunda dica"], atributos: { FOR: "?", AGI: "?", VIT: "?", DES: "?" }, skills: [[28, "Exemplo"]] },
        { nome: "Cavaleiro", nivel: "Classe 2", texto: "O que muda aqui.", dicas: ["Dica"] },
        { nome: "Cavaleiro Rúnico", nivel: "Classe 3", texto: "Foco da build.", dicas: ["Dica"] }
      ],
      equipamentos: {
        "Arma": { "Inicial": [[1101, "Por que usar"]], "Intermediário": [], "Endgame": [] },
        "Cabeça": { "Inicial": [] },
        "Armadura": { "Inicial": [] },
        "Escudo": { "Inicial": [] },
        "Capa": { "Inicial": [] },
        "Calçado": { "Inicial": [] },
        "Acessórios": { "Inicial": [] },
        "Cartas": { "Inicial": [] },
        "Consumíveis": { "Sempre": [[501, "Cura básica"]] }
      }
    },
    {
      nome: "Cavaleiro Draconiano",
      sobre: "Segunda build. Copie o formato da primeira.",
      fases: [{ nome: "Cavaleiro Draconiano", nivel: "Classe 4", texto: "A preencher." }],
      equipamentos: { "Arma": { "Endgame": [] } }
    }
  ]
};
