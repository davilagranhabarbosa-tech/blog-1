// Times e dados fictícios do campeonato
const times = [
    {
        nome: "Flamengo",
        pts: 45,
        jogos: 20,
        vitorias: 14,
        empates: 3,
        derrotas: 3
    },
    {
        nome: "Palmeiras",
        pts: 42,
        jogos: 20,
        vitorias: 12,
        empates: 6,
        derrotas: 2
    },
    {
        nome: "Grêmio",
        pts: 38,
        jogos: 20,
        vitorias: 11,
        empates: 5,
        derrotas: 4
    },
    {
        nome: "Bahia",
        pts: 35,
        jogos: 20,
        vitorias: 10,
        empates: 5,
        derrotas: 5
    },
    {
        nome: "Fluminense",
        pts: 32,
        jogos: 20,
        vitorias: 9,
        empates: 5,
        derrotas: 6
    },
    {
        nome: "Corinthians",
        pts: 29,
        jogos: 20,
        vitorias: 8,
        empates: 5,
        derrotas: 7
    }
];

// Seleciona a tabela no HTML
const tabela = document.getElementById("tabela-times");

// Adiciona os times à tabela
times.forEach((time, index) => {

    const linha = document.createElement("tr");

    linha.innerHTML = `
        <td>${index + 1}</td>
        <td>${time.nome}</td>
        <td>${time.pts}</td>
        <td>${time.jogos}</td>
        <td>${time.vitorias}</td>
        <td>${time.empates}</td>
        <td>${time.derrotas}</td>
    `;

    tabela.appendChild(linha);
});

// Botão de destaque
function mostrarMensagem() {
    alert(
        "🏆 Flamengo é o líder do campeonato!\n\n" +
        "A disputa pelo título está pegando fogo!"
    );
}