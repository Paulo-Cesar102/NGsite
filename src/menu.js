// Lista de links com rótulo, fundo (imagem ou cor) e URL de destino
var links = [
  {label: 'Super Mario', bg: './img/superMario.jpg', url: './paginaMario/paginaMario.html'}, 
  {label: 'Calculator', bg: './img/calculadora.png', url: '/jogoDaCalculadora/calculadora.html'}, 
  {label: 'Snake', bg: './img/snake.jpg', url: './paginaCobrinha/cobrinha.html'}, 
  {label: 'Beta', bg: '#27ae60'}, 
  {label: 'Beta', bg: '#f39c12'}, 
  {label: 'Beta', bg: '#2980b9'}
];

// Altura da janela do navegador
var windowHeight = window.innerHeight;
// Caso a altura seja 0, define como 238
if(windowHeight === 0) windowHeight = 238;

// Variáveis baseadas na altura da janela
var radius = windowHeight * 0.6, // raio do círculo
    circle = document.createElement('div'), // elemento do círculo
    borderSize = radius * 0.021, // espessura da borda
    totalArea = 48, // área total do arco onde os links serão distribuídos
    increment = totalArea / (links.length - 1), // incremento em graus entre os links
    startPoint = 0 - (totalArea / 2), // ponto inicial (graus negativos para centralizar)
    fontSize = radius * 0.12, // tamanho da fonte
    linkSize = radius * 0.25; // altura de cada link

// Aplica estilos no círculo
styleCircle();
// Adiciona o círculo ao body
addCircle();
// Adiciona os links ao body
addLinks();
// Estiliza os links posicionando em arco
styleLinks();

// Função que estiliza o círculo principal
function styleCircle() {
  circle.style.border = borderSize + 'px solid #fff';
  circle.style.width = radius * 2 + 'px';
  circle.style.height = radius * 2 + 'px';
  circle.style.borderRadius = radius + 'px';
  circle.style.position = 'absolute';
  circle.style.top = '-' + radius * 0.2 + 'px';
  circle.style.left = radius * -1 + 'px';
}

// Adiciona o círculo ao body
function addCircle() {
  document.body.appendChild(circle);
}

// Cria os elementos <a> para os links e spans para efeito hover
function addLinks() {
  for (var i = 0, l = links.length; i < l; i++) {
    link = document.createElement('a'), // cria o link
    hover = document.createElement('span'); // cria o efeito de hover

    link.href = links[i].url; // define a URL
    link.dataset.color = links[i].bg; // define o fundo como atributo data
    link.style.display = 'inline-block';
    link.style.textDecoration = 'none';
    link.style.color = '#fff';
    link.style.position = 'absolute';
    link.style.zIndex = 100;
    link.innerHTML = links[i].label; // texto do link

    hover.style.position = 'absolute';
    hover.style.display = 'inline-block';
    hover.style.zIndex = 50;
    hover.style.opacity = 0;

    // Adiciona os elementos ao body
    document.body.appendChild(link);
    document.body.appendChild(hover);

    // Eventos de mouse para o link
    link.addEventListener('mouseover', linkOver);
    link.addEventListener('mouseout', linkOut);

    // Salva referências para posterior estilização
    links[i].elem = link;
    links[i].hover = hover;
  }
}

// Aplica estilo e posição aos links com base no arco
function styleLinks() {
  for (var i = 0, l = links.length; i < l; i++) {
    var link = links[i].elem, hover = links[i].hover, deg = startPoint + (i * increment);

    // Estilo do link
    link.style.paddingLeft = radius * 1.2 + 'px';
    link.style.fontSize = fontSize + 'px';
    link.style.height = linkSize + 'px';
    link.style.lineHeight = linkSize + 'px';
    setTransformOrigin(link, '0px ' + linkSize * 0.5 + 'px');
    setTransition(link, 'all 0.2s ease-out');
    setTransform(link, 'rotate(' + deg + 'deg)');
    link.style.left = borderSize + 'px';
    link.style.top = (windowHeight / 2) - (windowHeight * 0.1) + borderSize + 'px';

    // Estilo do hover
    hover.style.left = borderSize + 'px';
    setTransformOrigin(hover, '0px ' + linkSize * 0.5 + 'px');
    setTransition(hover, 'all 0.2s ease-out');
    setTransform(hover, 'rotate(' + deg + 'deg)');
    hover.style.top = (windowHeight * 0.4) + borderSize + 'px';
    hover.style.width = radius + (borderSize / 2) + 'px';
    hover.style.height = linkSize + 'px';
    hover.style.borderRight = borderSize * 2 + 'px solid #fff';
  }
}

// Recalcula valores ao redimensionar a janela
window.onresize = function() {
  windowHeight = window.innerHeight;
  radius = windowHeight * 0.6;
  borderSize = radius * 0.021;
  fontSize = radius * 0.12;
  linkSize = radius * 0.25;
  styleCircle();
  styleLinks();
}

// Quando o mouse entra sobre o link
function linkOver(e) {
  var thisLink = e.target;
  var thisHover = thisLink.nextSibling;
  var bg = thisLink.dataset.color;

  thisLink.style.paddingLeft = radius * 1.25 + 'px'; // move o texto
  thisHover.style.opacity = 1; // mostra o hover

  // Verifica se é uma imagem com base na extensão
  if (bg.match(/\.(jpg|jpeg|png|gif|webp)$/i)) {
    document.body.style.backgroundImage = `url(${bg})`;
    document.body.style.backgroundSize = 'cover';
    document.body.style.backgroundPosition = 'center';
    document.body.style.backgroundRepeat = 'no-repeat';
    document.body.style.backgroundColor = ''; // limpa cor anterior
  } else {
    document.body.style.backgroundImage = ''; // remove imagem
    document.body.style.backgroundColor = bg; // aplica cor sólida
  }
}

// Quando o mouse sai do link
function linkOut(e) {
  var thisLink = e.target, thisHover = thisLink.nextSibling;
  thisLink.style.paddingLeft = radius * 1.2 + 'px'; // volta ao padding original
  thisHover.style.opacity = 0; // esconde o hover
}

// Define a transformação (rotação, escala, etc.) de forma cross-browser
function setTransform(element, string) {
  element.style.webkitTransform = string;
  element.style.MozTransform = string;
  element.style.msTransform = string;
  element.style.OTransform = string;
  element.style.transform = string;
}

// Define o ponto de origem da transformação (cross-browser)
function setTransformOrigin(element, string) {
  element.style.webkitTransformOrigin = string;
  element.style.MozTransformOrigin = string;
  element.style.msTransformOrigin = string;
  element.style.OTransformOrigin = string;
  element.style.transformOrigin = string;
}

// Define a transição CSS (cross-browser)
function setTransition(element, string) {
  element.style.webkitTransition = string;
  element.style.MozTransition = string;
  element.style.msTransition = string;
  element.style.OTransition = string;
  element.style.transition = string;
}
