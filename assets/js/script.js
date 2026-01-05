// === DADOS DAS VIAGENS (Simulando Banco de Dados) ===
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
        link: "https://docs.google.com/forms/d/e/1FAIpQLSdFS2CQhrGSwoPer_Zb09TPF6VzD-_Rk8y8OIy0fdeMNoeYWQ/viewform"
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
        link: "https://docs.google.com/forms/d/e/1FAIpQLScZxqv6S-nd4bcj36VCKNR7czuLfARcZZuWnpbruQRUeiEY6A/viewform"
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
        link: "https://docs.google.com/forms/d/e/1FAIpQLScZxqv6S-nd4bcj36VCKNR7czuLfARcZZuWnpbruQRUeiEY6A/viewform"
    }
};

// === FUNÇÕES DO MODAL ===

function abrirModal(idViagem) {
    const data = viagensData[idViagem];

    if (!data) {
        console.error("Viagem não encontrada!");
        return;
    }

    // 1. Preencher os dados no HTML
    document.getElementById('modal-titulo').innerText = data.titulo;
    document.getElementById('modal-data').innerHTML = `<i class="fa-regular fa-calendar"></i> ${data.data}`;
    document.getElementById('modal-preco').innerText = data.preco;
    document.getElementById('modal-condicoes').innerText = data.condicoes;
    document.getElementById('modal-btn-reserva').href = data.link;

    // 2. Preencher Lista de Inclusos (Limpar antes)
    const listaInclusos = document.getElementById('modal-lista-inclusos');
    listaInclusos.innerHTML = ""; // Limpa
    data.inclusos.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `<i class="${item.icone}"></i> ${item.texto}`;
        listaInclusos.appendChild(li);
    });

    // 3. Preencher Embarque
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
        <p><strong>Saída:</strong> <br>${data.horarios.saida}</p>
        <p><strong>Retorno:</strong> <br>${data.horarios.retorno}</p>
    `;

    // 5. Mostrar o Modal
    document.getElementById('modal-viagem').classList.add('active');
    document.body.style.overflow = "hidden"; // Trava rolagem do fundo
}

function fecharModal() {
    document.getElementById('modal-viagem').classList.remove('active');
    document.body.style.overflow = "auto"; // Destrava rolagem
}

// Fechar ao clicar fora do modal
document.getElementById('modal-viagem').addEventListener('click', function (e) {
    if (e.target === this) {
        fecharModal();
    }
});
