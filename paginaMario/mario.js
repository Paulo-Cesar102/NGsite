// Seleciona o elemento com a classe 'mario'
const mario = document.querySelector('.mario');

// Seleciona o elemento com a classe 'pipe'
const pipe = document.querySelector('.pipe');

// Seleciona o elemento de música com o ID 'musica'
const music = document.getElementById('musica');

// Seleciona o botão de controle de som
const controleBtn = document.getElementById('controle');

// Seleciona o menu (tela de fim de jogo)
const menu = document.querySelector('.menu');

// Seleciona o botão de jogar novamente
const btnPlay = document.querySelector('.btn-play');

// Seleciona o elemento onde aparece a pontuação final
let scoreFinal = document.querySelector('.scoreFinal');

// Seleciona o elemento que mostra a pontuação atual
let score = document.querySelector('.scoreValor');


// --------------------- PULO DO MARIO ---------------------

// Função que executa o pulo do Mario
const marioJump = (event) => {
    mario.classList.add('mario-jump'); // Adiciona a classe que faz o Mario pular

    // Após 500ms, remove a classe para permitir o próximo pulo
    setTimeout(() => {  
        mario.classList.remove('mario-jump');
    }, 500);
}

// Função que incrementa a pontuação
let scoreInicial = () => {
    score.innerHTML = parseInt(score.innerHTML) + 1; // Soma +1 à pontuação atual
}


// --------------------- LOOP DO JOGO ---------------------

// Cria um loop que roda a cada 10 milissegundos
let loop = setInterval(() => {

    // Pega a posição do Mario em relação ao chão
    let marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');

    // Pega a posição atual do cano (pipe)
    let pipePosition = pipe.offsetLeft;

    // Obtém a largura real dos elementos
    const marioWidth = mario.offsetWidth;
    const pipeWidth = pipe.offsetWidth;

    console.log('loop'); // Apenas para depuração

    // Verifica colisão: se o pipe encostou no Mario e o Mario está no chão
    if (pipePosition <= marioWidth && pipePosition > 0 && marioPosition < 80) {

        pipe.style.animation = 'none'; // Para a animação do pipe
        pipe.style.left = `${pipePosition}px`; // Congela o pipe na posição atual

        mario.style.animation = 'none'; // Para a animação do Mario
        mario.style.bottom = `${marioPosition}px`; // Congela o Mario na altura atual

        mario.src = 'imgs/game-over.png'; // Troca a imagem do Mario para "game over"

        // Ajusta o tamanho e posição do Mario para o visual do fim de jogo
        mario.style.width = '75px';
        mario.style.marginLeft = '50px';
        mario.style.marginBottom = '80px';

        clearInterval(loop); // Para o loop do jogo
        perdeu(); // Chama a função que exibe o menu de fim de jogo

    } else if (pipePosition <= marioWidth && pipePosition > 0) {
        scoreInicial(); // Aumenta a pontuação se passou perto sem colidir
    }

    // Se a pontuação for 100 ou mais, aumenta a velocidade do pipe
    if (score.innerHTML >= 100) {
        pipe.style.animationDuration = '0.8s';
    }

}, 10);


// --------------------- EVENTOS DE PULO ---------------------

// Faz o Mario pular ao pressionar qualquer tecla
document.addEventListener('keydown', marioJump);

// Faz o Mario pular ao clicar com o mouse (suporte mobile)
document.addEventListener('click', marioJump);


// --------------------- INÍCIO AUTOMÁTICO DA MÚSICA ---------------------

// Função que inicia a música quando o jogador interage pela 1ª vez
const startMusic = () => {
    music.volume = 0.2; // Define volume inicial

    // Tenta iniciar a música (pode ser bloqueado pelo navegador)
    if (music.paused) {
        music.play().catch(e => console.warn('Autoplay bloqueado:', e));
    }

    // Remove os eventos para evitar múltiplas tentativas de tocar
    document.removeEventListener('click', startMusic);
    document.removeEventListener('keydown', startMusic);
};

// Liga a música ao clicar ou pressionar tecla
document.addEventListener('click', startMusic);
document.addEventListener('keydown', startMusic);


// --------------------- BOTÃO DE SOM ---------------------

// Ao clicar no botão de som, alterna entre mudo e som
controleBtn.addEventListener('click', () => {
    music.muted = !music.muted; // Inverte o estado de som
    controleBtn.textContent = music.muted ? '🔇 Mudo' : '🔊 Som'; // Atualiza ícone
});


// --------------------- FIM DE JOGO ---------------------

// Função chamada quando o jogador perde
const perdeu = () => {
    menu.style.display = 'flex'; // Mostra o menu de fim de jogo
    scoreFinal.innerText = score.innerText; // Mostra a pontuação final
    music.pause(); // Pausa a música
};


// --------------------- REINICIAR O JOGO ---------------------

const resetGame = () => {

    // Esconde o menu de fim de jogo
    menu.style.display = 'none';

    // Restaura imagem e estilos do Mario
    mario.src = 'imgs/mario.gif';
    mario.style.width = '';
    mario.style.marginLeft = '';
    mario.style.marginBottom = '';
    mario.style.animation = '';
    mario.style.bottom = '';

    // Reinicia a animação do pipe
    pipe.style.animation = '';
    pipe.style.left = '';
    pipe.style.animationDuration = '1.5s';

    // Reseta pontuação
    scoreFinal.innerText = '00';
    score.innerText = '00';

    // Reinicia a música do começo
    music.currentTime = 0;
    music.play();

    // Reinicia o loop do jogo
    clearInterval(loop);
    loop = setInterval(() => {
        let marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');
        let pipePosition = pipe.offsetLeft;
        const marioWidth = mario.offsetWidth;
        const pipeWidth = pipe.offsetWidth;

        // Verifica colisão novamente
        if (pipePosition <= marioWidth && pipePosition > 0 && marioPosition < 80) {
            pipe.style.animation = 'none';
            pipe.style.left = `${pipePosition}px`;

            mario.style.animation = 'none';
            mario.style.bottom = `${marioPosition}px`;

            mario.src = 'imgs/game-over.png';
            mario.style.width = '75px';
            mario.style.marginLeft = '50px';
            mario.style.marginBottom = '80px';

            clearInterval(loop);
            perdeu();
        } else if (pipePosition <= marioWidth && pipePosition > 0) {
            scoreInicial();
        }

        // Aumenta a velocidade se pontuação >= 100
        if (parseInt(score.innerHTML) >= 100) {
            pipe.style.animationDuration = '0.8s';
        }
    }, 10);
};


// --------------------- BOTÃO "JOGAR NOVAMENTE" ---------------------

// Ao clicar no botão do menu, reinicia o jogo
btnPlay.addEventListener('click', ({ key }) => {
    menu.style.display = 'none'; // Esconde o menu
    scoreFinal.innerText = score.innerText = '00'; // Reseta pontuação
    resetGame(); // Reinicia o jogo
});
