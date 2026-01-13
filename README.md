# ✈️ B&V Turismo Website

Bem-vindo ao repositório oficial do site da **B&V Turismo**, uma agência de viagens focada em experiências personalizadas, preços justos e roteiros inesquecíveis, gerenciada por Barbara e Veronica.

Este projeto visa criar uma presença digital elegante, moderna e altamente funcional para a marca.

## 🚀 Tecnologias Utilizadas

*   **HTML5** (Semântico)
*   **CSS3** (Variáveis, Flexbox, Grid e Animações)
*   **JavaScript** (Interações dinâmicas e modais)
*   **FontAwesome** (Ícones)
*   **Google Fonts** (Outfit & Playfair Display)

---

## 🎨 Identidade Visual & Design

O site segue um estilo **"Corporate Premium"**, transmitindo confiança e sofisticação.

### Paleta de Cores
O design utiliza variáveis CSS (`:root`) para fácil manutenção:
*   🍷 **Vinho Escuro** (`#68191C`): Fundo principal (Nav, Footer, Faixas).
*   🔴 **Vermelho Terra** (`#C83C4C`): Botões primários e destaques.
*   ✨ **Creme/Dourado** (`#FFE1C4`): Ícones, detalhes e hovers.
*   🟡 **Amarelo Ouro** (`#FFD700`): Botões de conversão (VIP) e Coroa.

### Tipografia
*   **Títulos:** *Playfair Display* (Serifada, elegante).
*   **Corpo:** *Outfit* (Sans-serif, moderna e legível).

---

## ✅ Funcionalidades Implementadas

### 1. Estrutura e Navegação
- [x] **NavBar com Grid Layout:** Logo perfeitamente centralizado, links de navegação à esquerda e ícones sociais à direita
- [x] **Navegação por Âncoras:** Links "Promoções" e "Viagens" direcionam para seções específicas
- [x] **Footer "Sticky":** Rodapé que sempre fica ao final da página, com colunas de Endereço e Contato
- [x] **Responsividade:** Layout adaptável para Celulares, Tablets e Desktop

### 2. Conteúdo Principal (Home)
- [x] **Hero Section:** Banner principal com slogan *"Viver é a melhor viagem"* e botão CTA
- [x] **Diferenciais:** Seção de 3 colunas com ícones destacando "Atendimento com Alma", "Preço Justo" e "Roteiros Novos"
- [x] **Sobre Nós:** Apresentação das fundadoras Barbara e Veronica com foto personalizada

### 3. Seção Promocional (NOVO)
- [x] **Título Promocional:** "PROMOÇÕES B&V TURISMO" em destaque com fonte Playfair Display
- [x] **Layout Lado a Lado:** Grupo VIP e Cartão Fidelidade na mesma seção
- [x] **Seção Grupo VIP:** Faixa de destaque com botão pulsante levando ao grupo do WhatsApp
- [x] **Cartão Fidelidade Animado:** 
  - Design compacto com 9 ícones de ônibus (carimbos)
  - Animação de pulso sequencial nos carimbos
  - Badge "10ª VIAGEM GRÁTIS" com efeito de brilho
  - Efeitos hover interativos

### 4. Viagens Disponíveis
- [x] **Carrossel Horizontal:** Cards de viagens com scroll suave e scrollbar personalizada
- [x] **Cards Responsivos:** Tamanho fixo (320px) para consistência visual
- [x] **Modal de Detalhes (SPA):** Visualização rápida de roteiros, preços e inclusos em um pop-up moderno
- [x] **Seletor de Datas Múltiplas:** Para viagens com várias datas disponíveis (ex: Campos do Jordão)
  - Interface de calendário estilizada
  - Seleção dinâmica de data
  - Link de reserva atualizado automaticamente
- [x] **Integração Google Forms:** Botão "Garantir Minha Vaga" leva diretamente ao formulário de pré-reserva

### 5. Viagens Cadastradas
- [x] **Paraty, RJ** - 21 de Fevereiro (R$ 299,90)
- [x] **Copacabana, RJ** - 14 de Março (R$ 180,00)
- [x] **Festa da Uva & Vinho** - 07 de Fevereiro (R$ 99,90)
- [x] **Campos do Jordão, SP** - Múltiplas datas (13/06 e 04/07)

### 6. Engajamento e Conversão
- [x] **Refinamentos Visuais:** Animações suaves, bordas arredondadas e modal compacto
- [x] **Galeria de Momentos:** Seção estilo mosaico (Grid Layout) com fotos de experiências reais
- [x] **Mascote WhatsApp:** Botão flutuante personalizado com a "Arara Guia" (140px) no canto inferior direito
- [x] **Animações CSS:** 
  - Pulso nos botões VIP
  - Flutuação 3D no cartão fidelidade
  - Brilho no badge "GRÁTIS"
  - Hover effects nos cards

### 7. Rodapé (Footer)
- [x] **Layout Otimizado:** Certificações (Cadastur) à direita, Dados da Empresa e Pagamentos organizados à esquerda
- [x] **Design Clean:** Espaçamento aumentado para melhor leitura e hierarquia visual clara

---

## 📂 Estrutura de Pastas

```
B&Vturismosite_01/
│
├── index.html          # Página Principal
├── README.md           # Documentação
├── favicon.png         # Ícone do site
├── hero-bg.png         # Background do hero
│
└── assets/
    ├── css/
    │   └── style.css   # Estilos Globais (1600+ linhas)
    │
    ├── img/
    │   ├── geral/      # Imagens gerais (Mascote, Fundadoras)
    │   ├── hero/       # Banners
    │   └── destinos/   # Fotos de viagens (Paraty, Copacabana, etc.)
    │
    └── js/
        └── script.js   # Scripts de comportamento e modal
```

---

## 🎯 Destaques Técnicos

### CSS Grid para Navbar
Implementação de layout em grid com 3 colunas (`1fr auto 1fr`) para garantir centralização perfeita do logo, independente do tamanho dos elementos laterais.

### Sistema de Modal Dinâmico
JavaScript que popula o modal com dados estruturados de cada viagem, incluindo:
- Título, data e preço
- Lista de inclusos
- Informações logísticas (embarque, retorno)
- Seletor de datas para viagens com múltiplas opções

### Animações CSS Avançadas
- `@keyframes cardFloat`: Flutuação 3D do cartão fidelidade
- `@keyframes stampPulse`: Pulso sequencial nos carimbos
- `@keyframes badgeGlow`: Brilho pulsante no badge
- `@keyframes pulsar`: Efeito de onda nos botões VIP

### Carrossel Horizontal
Implementação de scroll horizontal com:
- `overflow-x: auto` para navegação por arrasto
- Scrollbar personalizada com cores da marca
- Cards com `flex-shrink: 0` para manter tamanho fixo

---

## 🔗 Repositório

O projeto está versionado no GitHub:
[https://github.com/Castigo1234/B-Vturismosite_01](https://github.com/Castigo1234/B-Vturismosite_01)

---

## 📝 Notas de Desenvolvimento

### Última Atualização: Janeiro 2026
- ✅ Implementado cartão fidelidade com animações
- ✅ Adicionada seção promocional integrada
- ✅ Corrigido alinhamento da navbar com CSS Grid
- ✅ Implementado carrossel horizontal para viagens
- ✅ Adicionado seletor de datas múltiplas
- ✅ Cadastradas 4 viagens com formulários Google

---

*Desenvolvido com 💜 por B&V Turismo*
