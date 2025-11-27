// Seleciona os elementos do HTML
const canvas = document.querySelector('.canvas'); // Canvas do jogo
const ctx = canvas.getContext('2d'); // Contexto 2D para desenhar
const score = document.querySelector('.scoreValor'); // Valor da pontuação atual
const scoreFinal = document.querySelector('.scoreFinal'); // Pontuação final mostrada no menu
const menu = document.querySelector('.menu'); // Menu de fim de jogo
const btnPlay = document.querySelector('.btn-play'); // Botão para reiniciar o jogo
const comeu = new Audio('./audios/audio.mp3'); // Áudio que toca ao comer a comida

// Tamanho de cada bloco da cobrinha e da comida
const size = 30;

// Posição inicial da cobrinha (um único bloco)
let cobra = [{ x: 270, y: 270 }];

// Direção inicial da cobrinha (vazia = parada)
let direcao = '';
let id; // ID do loop do jogo (para usar com setTimeout)

// Função para adicionar 10 pontos ao score
const adicionarScore = () => {
    score.innerText = parseInt(score.innerText) + 10;
}

// Gera um número aleatório entre min e max
const randomNumber = (min, max) => {
    return Math.round(Math.random() * (max - min) + min);
}

// Gera uma posição aleatória que respeita o grid de 30px
const randomPosition = () => {
    const number = randomNumber(0, canvas.width - size);
    return Math.round(number / 30) * 30;
}

// Gera uma cor RGB aleatória
const colorRgb = () => {
    const red = randomNumber(0, 255);
    const blue = randomNumber(0, 255);
    const white = randomNumber(0, 255);
    return `Rgb(${red}, ${blue}, ${white})`;
}

// Objeto representando a comida
const comida = {
    x: randomPosition(),
    y: randomPosition(),
    color: colorRgb()
};

// Desenha a comida no canvas
const desenharComida = () => {
    const { x, y, color } = comida;
    ctx.shadowColor = color;
    ctx.shadowBlur = 20;
    ctx.fillStyle = color;
    ctx.fillRect(x, y, size, size);
    ctx.shadowBlur = 0;
};

// Desenha a cobrinha no canvas
const desenhocobra = () => {
    ctx.fillStyle = '#98fb98'; // Cor do corpo
    cobra.forEach((position, index) => {
        if (index === cobra.length - 1) {
            ctx.fillStyle = 'green'; // Cor da cabeça
        }
        ctx.fillRect(position.x, position.y, size, size);
    });
};

// Move a cobrinha na direção definida
const moveCobra = () => {
    if (!direcao) return;

    const cabeca = cobra[cobra.length - 1];
    if (direcao == "right") cobra.push({ x: cabeca.x + size, y: cabeca.y });
    if (direcao == "left")  cobra.push({ x: cabeca.x - size, y: cabeca.y });
    if (direcao == "down")  cobra.push({ x: cabeca.x, y: cabeca.y + size });
    if (direcao == "up")    cobra.push({ x: cabeca.x, y: cabeca.y - size });

    cobra.shift(); // Remove o primeiro bloco (a "cauda")
};

// Desenha o grid no fundo do canvas
const desenharLinhas = () => {
    ctx.lineWidth = 1;
    ctx.strokeStyle = "#191919";
    for (let i = 30; i < canvas.width; i += 30) {
        ctx.beginPath();
        ctx.lineTo(i, 0);
        ctx.lineTo(i, 600);
        ctx.stroke();

        ctx.beginPath();
        ctx.lineTo(0, i);
        ctx.lineTo(600, i);
        ctx.stroke();
    }
};
desenharLinhas(); // Chama uma vez ao carregar

// Verifica se a cobrinha comeu a comida
const checkEat = () => {
    const cabeca = cobra[cobra.length - 1];
    if (cabeca.x == comida.x && cabeca.y == comida.y) {
        cobra.push(cabeca); // Aumenta a cobrinha
        comeu.play(); // Toca o som

        // Gera nova posição da comida (fora da cobrinha)
        let x = randomPosition();
        let y = randomPosition();
        while (cobra.find((p) => p.x == x && p.y == y)) {
            x = randomPosition();
            y = randomPosition();
        }

        comida.x = x;
        comida.y = y;
        comida.color = colorRgb();
        adicionarScore();
    }
};

// Verifica se houve colisão (paredes ou com o próprio corpo)
const colision = () => {
    const cabeca = cobra[cobra.length - 1];
    const parede = cabeca.x < 0 || cabeca.x >= canvas.width || cabeca.y < 0 || cabeca.y >= canvas.height;

    const neckIndex = cobra.length - 2;
    const colisaoCobra = cobra.find((position, index) => {
        return index < neckIndex && position.x == cabeca.x && position.y == cabeca.y;
    });

    if (parede || colisaoCobra) {
        gamerOver(); // Fim de jogo
    }
};

// Mostra o menu de fim de jogo
const gamerOver = () => {
    direcao = '';
    menu.style.display = 'flex';
    canvas.style.filter = "blur(5px)";
    scoreFinal.innerText = "Score: " + score.innerText;
};

// Loop principal do jogo
const gameloop = () => {
    ctx.clearRect(0, 0, 600, 600); // Limpa o canvas
    desenharLinhas();
    desenharComida();
    moveCobra();
    desenhocobra();
    checkEat();
    colision();

    id = setTimeout(() => {
        gameloop();
    }, 300); // Repete a cada 300ms
};

gameloop(); // Inicia o jogo

// Escuta as teclas de seta para mudar a direção
document.addEventListener('keydown', ({ key }) => {
    if (key == 'ArrowRight' && direcao != 'left') direcao = 'right';
    if (key == 'ArrowLeft'  && direcao != 'right') direcao = 'left';
    if (key == 'ArrowUp'    && direcao != 'down') direcao = 'up';
    if (key == 'ArrowDown'  && direcao != 'up') direcao = 'down';
});

// Reinicia o jogo ao clicar no botão
btnPlay.addEventListener('click', ({ key }) => {
    score.innerText = '00';
    menu.style.display = 'none';
    canvas.style.filter = 'none';
    cobra = [{ x: 270, y: 270 }];
    direcao = '';
});
