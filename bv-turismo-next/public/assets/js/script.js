// === GATEKEEPER MODEL - SCRIPT ATUALIZADO ===

// === DADOS DAS VIAGENS (Com Links de Checkout) ===
// AQUI VOCÊ EDITA OS PREÇOS E LINKS DAS VIAGENS
// Cada bloco com nome (paraty, guaratuba) é uma viagem diferente.
const viagensData = {
    paraty: {
        titulo: "Bate e Volta - Paraty",
        data: "25 de Outubro",
        preco: "150,00",
        condicoes: "Crianças de colo até 5 anos não pagam",
        inclusos: [
            { icone: "fa-solid fa-bus", texto: "Ônibus Semi-Leito" },
            { icone: "fa-solid fa-utensils", texto: "Kit Lanche na Ida" },
            { icone: "fa-solid fa-user-shield", texto: "Seguro Viagem" },
            { icone: "fa-solid fa-map-location-dot", texto: "Guia Turístico Credenciado" }
        ],
        embarque: [
            "Havan (Hortolândia)",
            "Largo do Pará (Campinas)",
            "Praça das Bandeiras (Sumaré)"
        ],
        horarios: {
            saida: "23h30 (Sexta) - Chegada prevista 06h00",
            retorno: "17h00 (Sábado) - Chegada prevista 23h00"
        },

        // Link direto do Checkout (Kiwify/Stripe/etc)
        // COLE AQUI O LINK QUE O CLIENTE VAI CLICAR PARA PAGAR
        checkoutUrl: "https://pay.kiwify.com.br/rR4NIIA"
    },
    guaratuba: {
        titulo: "Bate e Volta - Guaratuba",
        data: "15 de Novembro (Feriado)",
        preco: "180,00",
        condicoes: "Crianças até 5 anos no colo free",
        inclusos: [
            { icone: "fa-solid fa-bus", texto: "Ônibus Semi-Leito" },
            { icone: "fa-solid fa-utensils", texto: "Café da manhã incluso" },
            { icone: "fa-solid fa-user-shield", texto: "Seguro Viagem" },
            { icone: "fa-solid fa-umbrella-beach", texto: "Dia livre na praia" },
            { icone: "fa-solid fa-map-location-dot", texto: "Guia Turístico Credenciado" }
        ],
        embarque: [
            "Havan (Hortolândia)",
            "Largo do Pará (Campinas)",
            "Praça das Bandeiras (Sumaré)"
        ],
        horarios: {
            saida: "00h00 (Sexta) - Chegada prevista 07h00",
            retorno: "18h00 (Sábado) - Chegada prevista 00h00"
        },
        checkoutUrl: "https://pay.kiwify.com.br/GUARATUBA_LINK"
    },
    campos: {
        titulo: "Campos do Jordão - SP",
        data: "Em breve",
        preco: "120,00",
        condicoes: "Consulte condições para grupos",
        inclusos: [
            { icone: "fa-solid fa-bus", texto: "Transporte Executivo" },
            { icone: "fa-solid fa-camera", texto: "City Tour nos pontos turísticos" },
            { icone: "fa-solid fa-user-shield", texto: "Seguro Viagem" },
            { icone: "fa-solid fa-person-hiking", texto: "Guia Local" }
        ],
        embarque: [
            "Havan (Hortolândia)",
            "Largo do Pará (Campinas)",
            "Praça das Bandeiras (Sumaré)"
        ],
        horarios: {
            saida: "06h00 (Domingo)",
            retorno: "18h00 (Domingo)"
        },
        checkoutUrl: "https://pay.kiwify.com.br/CAMPOS_LINK"
    }
};

// Variável para saber qual viagem está sendo visualizada
let viagemAtualId = "";

// === FUNÇÕES DO MODAL ===
// SÃO AS FUNÇÕES QUE FAZEM A JANELINHA ABRIR NA TELA

function abrirModal(idViagem) {
    viagemAtualId = idViagem;
    const data = viagensData[idViagem];

    if (!data) {
        console.error("Viagem não encontrada!");
        return;
    }

    // Resetar visualização
    document.getElementById('modal-detalhes-view').style.display = 'block';

    const modalFooter = document.getElementById('modal-footer-view');
    if (modalFooter) modalFooter.style.display = 'flex';

    // Esconder form view antigo se existir
    const formView = document.getElementById('modal-form-view');
    if (formView) formView.style.display = 'none';

    // 1. Preencher os dados no HTML
    document.getElementById('modal-titulo').innerText = data.titulo;
    document.getElementById('modal-data').innerHTML = `<i class="fa-regular fa-calendar"></i> ${data.data}`;
    document.getElementById('modal-preco').innerText = data.preco;
    document.getElementById('modal-condicoes').innerText = data.condicoes;

    // === BOTÃO GATEKEEPER ===
    // Configurar botão para ir direto ao checkout
    const btnReserva = document.getElementById('modal-btn-reserva');

    // Resetar
    btnReserva.onclick = null;
    btnReserva.removeAttribute('href');

    // Texto e Ícone
    btnReserva.innerHTML = 'GARANTIR MINHA VAGA <i class="fa-solid fa-check"></i>';

    // Ação de Redirect
    btnReserva.onclick = function () {
        if (data.checkoutUrl) {
            // Abre o checkout em nova aba
            window.open(data.checkoutUrl, '_blank');
        } else {
            alert("Vendas ainda não iniciaram para este destino!");
        }
    };

    // 2. Preencher Lista de Inclusos e Embarque
    const listaInclusos = document.getElementById('modal-lista-inclusos');
    listaInclusos.innerHTML = "";
    data.inclusos.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `<i class="${item.icone}"></i> ${item.texto}`;
        listaInclusos.appendChild(li);
    });

    const listaEmbarque = document.getElementById('modal-embarque');
    listaEmbarque.innerHTML = "";
    data.embarque.forEach(local => {
        const li = document.createElement('li');
        li.innerText = local;
        listaEmbarque.appendChild(li);
    });

    // 4. Preencher Horários
    const divHorarios = document.getElementById('modal-horarios');
    divHorarios.innerHTML = `
        <p><strong>Saída:</strong> ${data.horarios.saida}</p>
        <p><strong>Retorno:</strong> ${data.horarios.retorno}</p>
    `;

    // 5. Exibir o Modal
    document.getElementById('modal-viagem').style.display = 'flex';
}

function fecharModal() {
    document.getElementById('modal-viagem').style.display = 'none';
}

// Fechar ao clicar fora
window.onclick = function (event) {
    const modal = document.getElementById('modal-viagem');
    if (event.target == modal) {
        fecharModal();
    }
}

// === CONTAGEM REGRESSIVA (URGÊNCIA) ===
function iniciarContadores() {
    // Seleciona todos os elementos com a classe 'countdown-timer'
    const timers = document.querySelectorAll('.countdown-timer');

    timers.forEach(timer => {
        // Define um tempo aleatório entre 10 e 40 minutos para cada card (simulação)
        let duration = Math.floor(Math.random() * (40 - 15 + 1) + 15) * 60;

        const updateTimer = () => {
            const minutes = Math.floor(duration / 60);
            const seconds = duration % 60;

            // Formata para 00:00
            const formattedMin = minutes.toString().padStart(2, '0');
            const formattedSec = seconds.toString().padStart(2, '0');

            timer.innerHTML = `<i class="fa-regular fa-clock"></i> Oferta encerra em: ${formattedMin}:${formattedSec}`;

            if (duration > 0) {
                duration--;
            } else {
                duration = 15 * 60; // Reinicia ciclo
            }
        };

        updateTimer();
        setInterval(updateTimer, 1000);
    });
}

// Inicializa contadores quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    iniciarContadores();
});
