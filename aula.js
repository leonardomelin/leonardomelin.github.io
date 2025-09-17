// Função para alterar a cor de fundo da página
function changeBackgroundColor() {
    const colors = ["#FF5733", "#33FF57", "#3357FF", "#F1C40F", "#9B59B6"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
}

// Adiciona um evento de clique ao botão
document.getElementById('changeColorBtn').addEventListener('click', changeBackgroundColor);
