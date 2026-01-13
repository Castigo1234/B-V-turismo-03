// === DADOS DAS VIAGENS (Simulando Banco de Dados) ===
const viagensData = {
    copacabana: {
        titulo: "Copacabana, RJ",
        data: "14 de Março",
        preco: "180,00",
        condicoes: "Crianças de colo até 5 anos não pagam",
        inclusos: [
            { icone: "fa-solid fa-bus", texto: "Ônibus Semi-Leito" },
            { icone: "fa-solid fa-utensils", texto: "Kit Lanche" },
            { icone: "fa-solid fa-user-shield", texto: "Seguro Viagem" },
            { icone: "fa-solid fa-umbrella-beach", texto: "Dia livre na praia" }
        ],
        embarque: [
            "Havan (Hortolândia)",
            "Largo do Pará (Campinas)",
            "Praça das Bandeiras (Sumaré)"
        ],
        horarios: {
            saida: "23h00 (Quinta) - Chegada prevista 06h00",
            retorno: "17h00 (Sexta) - Chegada prevista 23h30"
        },
        link: "https://forms.gle/xtmRgGBi5FQuHKJQ8"
    },
    paraty: {
        titulo: "Paraty, PR",
        data: "21 de Fevereiro",
        preco: "299,90",
        condicoes: "Crianças de colo até 5 anos não pagam",
        inclusos: [
            { icone: "fa-solid fa-bus", texto: "Ônibus Executivo" },
            { icone: "fa-solid fa-utensils", texto: "Lanche de Cortesia" },
            { icone: "fa-solid fa-mug-hot", texto: "Café da Manhã Buffet à Vontade" },
            { icone: "fa-solid fa-ship", texto: "Passeio de Barco até a Ilha do Pelado" }
        ],
        embarque: [
            "Havan (Hortolândia)",
            "Largo do Pará (Campinas)",
            "Praça das Bandeiras (Sumaré)"
        ],
        horarios: {
            saida: "23h30 (Sexta-feira)",
            retorno: "17h00 (Sábado)"
        },
        link: "https://forms.gle/Fo75pP2ETvjn6n567"
    },
    festaUva: {
        titulo: "Festa da Uva & Vinho",
        data: "07 de Fevereiro (Sábado)",
        preco: "99,90",
        condicoes: "Crianças de colo até 5 anos não pagam",
        inclusos: [
            { icone: "fa-solid fa-wine-bottle", texto: "Vila do Vinho" },
            { icone: "fa-solid fa-cheese", texto: "Espaço Deguste Jundiaí" },
            { icone: "fa-solid fa-utensils", texto: "Praça de Alimentação" },
            { icone: "fa-solid fa-masks-theater", texto: "Atrações Culturais" },
            { icone: "fa-solid fa-bus", texto: "Ônibus Semi-Leito" },
            { icone: "fa-solid fa-cookie-bite", texto: "Kit Lanche" }
        ],
        embarque: [
            "Havan (Hortolândia)",
            "Largo do Pará (Campinas)",
            "Praça das Bandeiras (Sumaré)"
        ],
        horarios: {
            saida: "07h00 (Sábado)",
            retorno: "19h00 (Sábado)"
        },
        link: "https://forms.gle/1vnwGn2KV562dLyv7"
    },
    campos: {
        titulo: "Campos do Jordão - SP",
        multiData: true, // Flag para indicar múltiplas datas
        datas: [
            {
                id: "campos_junho",
                data: "13 de Junho",
                dataCompleta: "13/06/2026",
                link: "https://forms.gle/7Pj47yANAF8Bb3zY9"
            },
            {
                id: "campos_julho",
                data: "04 de Julho",
                dataCompleta: "04/07/2026",
                link: "https://forms.gle/DJC9WfDKtme1rLkJ7"
            }
        ],
        preco: "220,00",
        condicoes: "Crianças de colo até 5 anos não pagam",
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
            saida: "06h00 (Sábado)",
            retorno: "20h00 (Sábado)"
        }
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

    // Se for multi-data, mostrar "Múltiplas datas disponíveis", senão mostrar a data única
    if (data.multiData) {
        document.getElementById('modal-data').innerHTML = `<i class="fa-regular fa-calendar"></i> Múltiplas datas disponíveis`;
    } else {
        document.getElementById('modal-data').innerHTML = `<i class="fa-regular fa-calendar"></i> ${data.data}`;
    }

    document.getElementById('modal-preco').innerText = data.preco;
    document.getElementById('modal-condicoes').innerText = data.condicoes;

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

    // 5. LÓGICA PARA MÚLTIPLAS DATAS (CALENDÁRIO)
    const dateSelector = document.getElementById('modal-date-selector');
    const dateOptions = document.getElementById('date-options');
    const btnReserva = document.getElementById('modal-btn-reserva');

    if (data.multiData && data.datas) {
        // Mostrar o seletor de data
        dateSelector.style.display = 'block';
        dateOptions.innerHTML = ''; // Limpar opções anteriores

        // Criar os cards de data
        data.datas.forEach((opcaoData, index) => {
            const dateCard = document.createElement('div');
            dateCard.className = 'date-option';
            if (index === 0) dateCard.classList.add('selected'); // Primeira data selecionada por padrão

            // Extrair dia e mês da data completa (ex: "13/06/2026" -> "13 JUN")
            const [dia, mes] = opcaoData.dataCompleta.split('/');
            const meses = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
            const mesNome = meses[parseInt(mes) - 1];

            dateCard.innerHTML = `
                <div class="date-icon"><i class="fa-solid fa-calendar-check"></i></div>
                <div class="date-day">${dia}</div>
                <div class="date-full">${mesNome} 2026</div>
            `;

            // Evento de clique para selecionar a data
            dateCard.addEventListener('click', () => {
                // Remover seleção de todos os cards
                document.querySelectorAll('.date-option').forEach(card => card.classList.remove('selected'));
                // Adicionar seleção ao card clicado
                dateCard.classList.add('selected');
                // Atualizar o link do botão
                btnReserva.href = opcaoData.link;
            });

            dateOptions.appendChild(dateCard);
        });

        // Definir o link inicial (primeira data)
        btnReserva.href = data.datas[0].link;

    } else {
        // Esconder o seletor de data para viagens com data única
        dateSelector.style.display = 'none';
        // Definir o link direto
        btnReserva.href = data.link;
    }

    // 6. Mostrar o Modal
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
