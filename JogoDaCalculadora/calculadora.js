const video = document.getElementById("introVideo");
// Seleciona o elemento de vídeo de introdução pelo ID

const overlay = document.getElementById("video-overlay");
// Seleciona a camada preta sobre o vídeo (que cobre a tela)

const calc = document.querySelector(".calculadora");
// Seleciona o container da calculadora

// Quando o vídeo terminar de reproduzir:
video.addEventListener("ended", () => {
  overlay.style.display = "none"; // Esconde o overlay do vídeo
  calc.style.display = "block";   // Exibe a calculadora
});

let insert = (num) => {
  // Função para inserir números ou operadores no visor da calculadora
  const resultado = document.getElementById('resultado');
  resultado.innerHTML += num; // Adiciona o valor clicado ao conteúdo atual
};

let apagar = () => {
  // Função que limpa completamente o visor da calculadora
  document.getElementById('resultado').innerHTML = '';
};

let voltar = () => {
  // Função que remove o último caractere do visor (como backspace)
  let numero = document.getElementById('resultado').innerHTML;
  document.getElementById('resultado').innerHTML = numero.slice(0, -1);
};

let calcular = () => {
  // Função que realiza o cálculo do que está no visor
  let numero = document.getElementById('resultado').innerHTML;
  const resultado = document.getElementById('resultado');
  const explosaoImg = document.getElementById('explosao');
  const som = document.getElementById('somExplosao');

  if (numero.includes('/0')) {
    // Se o cálculo tentar dividir por zero:
    resultado.innerHTML = '';                     // Limpa o visor
    resultado.classList.add('explodiu');          // Adiciona uma classe CSS para estilizar

    explosaoImg.style.display = 'block';          // Exibe o GIF da explosão
    som.play();                                   // Reproduz o som de explosão

    setTimeout(() => {
      // Depois de 2,1 segundos:
      resultado.innerHTML = '';                   // Limpa novamente o visor
      resultado.classList.remove('explodiu');     // Remove a classe da explosão
      explosaoImg.style.display = 'none';         // Esconde a imagem da explosão
    }, 2100);
  } else if (numero) {
    // Se não for divisão por zero e o campo não estiver vazio:
    resultado.innerHTML = eval(numero);           // Avalia e mostra o resultado
  }
};
