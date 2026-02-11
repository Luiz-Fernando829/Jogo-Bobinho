const container = document.getElementById('container');
const audioErro = document.getElementById('audioErro');
const audioAcerto = document.getElementById('audioAcerto');

const mensagensErro = ["Errou feio!", "Tente novamente, pato.", "Longe disso!", "Nops!", "Tá quente... não, tá frio!"];
const mensagensAcerto = ["FINALMENTE!", "Não acredito, foi sorte!", "Aê, gênio!", "Milagre!"];

const totalBotoes = 12; // Quantos botões você quer?
const botaoCorreto = Math.floor(Math.random() * totalBotoes);

for (let i = 0; i < totalBotoes; i++) {
    const btn = document.createElement('button');
    btn.innerText = `Botão ${i + 1}`;
    
    btn.onclick = () => {
        if (i === botaoCorreto) {
            // Lógica de Acerto
            const msg = mensagensAcerto[Math.floor(Math.random() * mensagensAcerto.length)];
            alert(msg);
            audioAcerto.play();
            confetti(); // Chama a função de confetes
        } else {
            // Lógica de Erro
            const msg = mensagensErro[Math.floor(Math.random() * mensagensErro.length)];
            alert(msg);
            audioErro.play();
        }
    };
    
    container.appendChild(btn);
}
