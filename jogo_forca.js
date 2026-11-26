// =====================================
// JOGO DA FORCA
// =====================================

const palavras = [
    "MAGALI",
    "MONICA",
    "CASCAO",
    "CONRAD",
    "O VERÃO QUE MUDOU MINHA VIDA",
    "DISNEY",
    "NATUREZA",
    "AVENTURA",
    "TECNOLOGIA",
    "PROGRAMACAO",
    "ESCOLA",
    "CIDADE",
    "FLORESTA",
    "MONTANHA",
    "ANIMAIS",
    "UNIVERSO"
];

let palavraSorteada = "";
let letrasCorretas = [];
let letrasErradas = [];
let vidas = 6;
let jogoAtivo = true;

// =====================================
// ELEMENTOS DO HTML
// =====================================

const canvas = document.getElementById("forca");
const ctx = canvas.getContext("2d");

const campo = document.getElementById("letra");
const botaoEnviar = document.getElementById("enviar");
const botaoReiniciar = document.getElementById("reiniciar");
const mensagem = document.getElementById("mensagem");

// =====================================
// DESENHAR LINHAS
// =====================================

function linha(x1, y1, x2, y2) {

    ctx.beginPath();

    ctx.moveTo(x1, y1);

    ctx.lineTo(x2, y2);

    ctx.stroke();
}

// =====================================
// DESENHAR O BONECO
// =====================================

function desenharBoneco(erros) {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "#24352d";

    ctx.lineWidth = 6;

    ctx.lineCap = "round";

    ctx.lineJoin = "round";

    // Estrutura da forca

    linha(25, 275, 210, 275);

    linha(70, 275, 70, 25);

    linha(70, 25, 205, 25);

    linha(205, 25, 205, 55);

    linha(70, 65, 110, 25);

    // Cabeça

    if (erros >= 1) {

        ctx.beginPath();

        ctx.arc(205, 82, 27, 0, Math.PI * 2);

        ctx.stroke();

    }

    // Corpo

    if (erros >= 2) {

        linha(205, 109, 205, 185);

    }

    // Braço esquerdo

    if (erros >= 3) {

        linha(205, 130, 165, 160);

    }

    // Braço direito

    if (erros >= 4) {

        linha(205, 130, 245, 160);

    }

    // Perna esquerda

    if (erros >= 5) {

        linha(205, 185, 168, 230);

    }

    // Perna direita

    if (erros >= 6) {

        linha(205, 185, 242, 230);

    }

}

// =====================================
// ATUALIZAR TELA
// =====================================

function atualizarTela() {

    const exibicao = [...palavraSorteada]
        .map(letra =>
            letrasCorretas.includes(letra) ? letra : "_"
        )
        .join(" ");

    document.getElementById("palavra").textContent = exibicao;

    document.getElementById("vidas").textContent = vidas;

    document.getElementById("erros").textContent =
        letrasErradas.length > 0
            ? letrasErradas.join(", ")
            : "Nenhuma";

}

// =====================================
// INICIAR OU REINICIAR JOGO
// =====================================

function iniciarJogo() {

    const indice = Math.floor(
        Math.random() * palavras.length
    );

    palavraSorteada = palavras[indice];

    letrasCorretas = [];

    letrasErradas = [];

    vidas = 6;

    jogoAtivo = true;

    mensagem.textContent = "";

    mensagem.className = "";

    campo.value = "";

    campo.disabled = false;

    botaoEnviar.disabled = false;

    desenharBoneco(0);

    atualizarTela();

    campo.focus();

}

// =====================================
// VERIFICAR LETRA
// =====================================

function verificarLetra() {

    if (!jogoAtivo) return;

    const letra = campo.value.trim().toLocaleUpperCase("pt-BR");

    campo.value = "";

    // Verificar se digitou uma letra

    if (!/^[A-Z]$/.test(letra)) {

        mensagem.textContent = "Digite apenas uma letra de A a Z.";

        mensagem.className = "aviso";

        campo.focus();

        return;

    }

    // Verificar letras repetidas

    if (
        letrasCorretas.includes(letra) ||
        letrasErradas.includes(letra)
    ) {

        mensagem.textContent =
            "Você já tentou essa letra. Escolha outra!";

        mensagem.className = "aviso";

        campo.focus();

        return;

    }

    mensagem.textContent = "";

    mensagem.className = "";

    // Verificar acerto

    if (palavraSorteada.includes(letra)) {

        letrasCorretas.push(letra);

    } else {

        letrasErradas.push(letra);

        vidas--;

        desenharBoneco(6 - vidas);

    }

    atualizarTela();

    // Verificar vitória

    const venceu = [...palavraSorteada].every(
        letraAtual => letrasCorretas.includes(letraAtual)
    );

    if (venceu) {

        mensagem.textContent = "PARABÉNS! VOCÊ VENCEU!";

        mensagem.className = "sucesso";

        finalizarJogo();

    }

    // Verificar derrota

    else if (vidas === 0) {

        mensagem.textContent =
            `VOCÊ PERDEU! A palavra era: ${palavraSorteada}`;

        mensagem.className = "derrota";

        finalizarJogo();

    }

    campo.focus();

}

// =====================================
// FINALIZAR JOGO
// =====================================

function finalizarJogo() {

    jogoAtivo = false;

    campo.disabled = true;

    botaoEnviar.disabled = true;

}

// =====================================
// BOTÃO ENVIAR
// =====================================

botaoEnviar.addEventListener("click", verificarLetra);

// =====================================
// BOTÃO REINICIAR
// =====================================

botaoReiniciar.addEventListener("click", iniciarJogo);

// =====================================
// TECLA ENTER
// =====================================

campo.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        verificarLetra();

    }

});

// =====================================
// INICIAR AUTOMATICAMENTE
// =====================================

iniciarJogo();
