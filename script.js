// Base de dados simulando a integração com o sistema de ensino/conhecimento
const baseConhecimento = [
    {
        id: 1,
        categoria: "auto",
        titulo: "Reboque",
        conteúdo: "A assistência de reboque (ou guincho) é um serviço que garante o transporte do seu veículo até uma oficina ou local seguro quando ele não consegue rodar por meios próprios. Geralmente oferecida por seguradoras ou planos de assistência automotiva, é acionada em casos de acidentes, panes mecânicas, elétricas ou pane seca"
    },
    {
        id: 2,
        categoria: "auto",
        titulo: "Assistência AUTO",
        conteúdo: "A assistência veicular é um serviço de suporte 24 horas para motoristas que enfrentam imprevistos como panes mecânicas ou elétricas, pneus furados, falta de combustível, chaves perdidas ou a necessidade de guincho. É uma solução rápida e prática para garantir a sua mobilidade e segurança na estrada."
    },
    {
        id: 3,
        categoria: "auto",
        titulo: "Assistência Moto",
        conteúdo: "A assistência veicular é um serviço de suporte 24 horas para motoristas que enfrentam imprevistos como panes mecânicas ou elétricas, pneus furados, falta de combustível, chaves perdidas ou a necessidade de guincho. É uma solução rápida e prática para garantir a sua mobilidade e segurança na estradaA assistência moto é um serviço de socorro e suporte emergencial para motociclistas, oferecido por seguradoras, cartões de crédito ou empresas de assistência veicular. O objetivo é garantir a sua segurança e mobilidade quando ocorrem imprevistos na rua."
    },
    {
        id: 4,
        categoria: "residencial",
        titulo: "Assistência Residêncial",
        conteúdo: "A assistência residencial é um pacote de serviços de emergência e conveniência para o seu imóvel. Ela garante o envio de profissionais (como encanadores e eletricistas) para resolver imprevistos cotidianos, cobrindo a mão de obra dentro de um limite contratado."
    },
    {
        id: 5,
        categoria: "pet",
        titulo: "Assistência PET",
        conteúdo: "A Assistência PET é um pacote de serviços voltado para cães e gatos,  como um benefício do seu cartão Elo"
    }
];

// Elementos do DOM
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const articlesContainer = document.getElementById('articles-container');
const categoryLinks = document.querySelectorAll('.category-link');

function abrirMenu() {
    document.getElementById("menu").classList.toggle("ativo");
}

let categoriaAtual = 'all';

// --- ALTERAÇÃO AQUI: Adicionado o parâmetro 'termoBusca' ---
function renderizarArtigos(artigos, termoBusca = '') {
    articlesContainer.innerHTML = '';

    if (artigos.length === 0) {
        articlesContainer.innerHTML = '<p class="no-results">Nenhum artigo encontrado para a sua busca ou categoria.</p>';
        return;
    }

    artigos.forEach(artigo => {
        let titulo = artigo.titulo;
        let conteudo = artigo.conteúdo;

        // --- ALTERAÇÃO AQUI: Se houver termo digitado, aplica o realce com RegEx ---
        if (termoBusca.trim() !== '') {
            const regex = new RegExp(`(${termoBusca})`, 'gi');
            titulo = titulo.replace(regex, '<mark class="destaque">$1</mark>');
            conteudo = conteudo.replace(regex, '<mark class="destaque">$1</mark>');
        }

        const card = document.createElement('div');
        card.className = 'article-card';
        card.innerHTML = `
            <h4>${titulo}</h4>
            <p>${conteudo}</p>
        `;
        articlesContainer.appendChild(card);
    });
}

// Função para filtrar e buscar artigos de forma integrada
function filtrarEBuscar() {
    const termoBusca = searchInput.value.toLowerCase().trim();
    // Guardamos o termo original (sem o toLowerCase) para enviar para o renderizador
    const termoOriginal = searchInput.value.trim(); 

    const artigosFiltrados = baseConhecimento.filter(artigo => {
        const correspondeCategoria = (categoriaAtual === 'all' || artigo.categoria === categoriaAtual);
        
        const correspondeBusca = artigo.titulo.toLowerCase().includes(termoBusca) || 
                                 artigo.conteúdo.toLowerCase().includes(termoBusca);

        return correspondeCategoria && correspondeBusca;
    });

    // --- ALTERAÇÃO AQUI: Passamos o termoOriginal para a função de renderizar ---
    renderizarArtigos(artigosFiltrados, termoOriginal);
}

// Event Listeners para a Busca
searchBtn.addEventListener('click', filtrarEBuscar);
searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        filtrarEBuscar();
    }
});

// Event Listeners para os links da Sidebar (Categorias)
categoryLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        categoryLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');

        categoriaAtual = link.getAttribute('data-category');
        filtrarEBuscar();
    });
});

// Inicialização da Página (Renderiza todos de início)
document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('[data-category="all"]').classList.add('active');
    renderizarArtigos(baseConhecimento);
});

