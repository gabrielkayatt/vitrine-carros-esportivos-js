// Variáveis para o sistema
var list = document.querySelectorAll('.item');
var prev = document.getElementById('prev');
var next = document.getElementById('next');
var count = list.length;
var active = 0;
var timer;

// Função para trocar o slide
function mostraSlide(index){
    // Remove o ativo anterior
    var activeOld = document.querySelector('.active');
    if(activeOld) activeOld.classList.remove('active');

    // Define no ativo
    active = index;
    list[active].classList.add('active');
}

// Função para ir para o slide anterior
function prevSlide(){
    var posicao = active <= 0 ? count - 1 : active -1;
    mostraSlide(posicao);
}

// Função para ir para o slide posterior
function nextSlide(){
    var posicao = active >= count - 1 ? 0 : active + 1;
    mostraSlide(posicao);
}

// Evento para o botão prev
prev.onclick = () => {
    prevSlide();
    paraTimer();
}

// Evento para o botão next
next.onclick = () => {
    nextSlide();
    paraTimer();
}

// Função do timer
function avanca(){
    timer = setInterval('nextSlide()', 3000);
}

// Ativando a função do timer
avanca();

// Função para parar o timer
function paraTimer(){
    clearInterval(timer);
    avanca();
}