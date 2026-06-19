// Aguarda o DOM (HTML) carregar completamente
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. SISTEMA DE BUSCA DE POSTS
    const searchInput = document.getElementById("search-input");
    const postCards = document.querySelectorAll(".post-card");

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            const searchTerm = e.target.value.toLowerCase();

            postCards.forEach(card => {
                const title = card.querySelector("h3").textContent.toLowerCase();
                
                // Se o título contiver o que foi digitado, mostra o card, se não, esconde
                if (title.includes(searchTerm)) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        });
    }

    // 2. SIMULAÇÃO DE LEITURA DO ARTIGO
    const readMoreButtons = document.querySelectorAll(".post-card a");

    readMoreButtons.forEach(button => {
        button.addEventListener("click", (e) => {
            e.preventDefault(); // Evita que a página recarregue
            const postTitle = button.parentElement.querySelector("h3").textContent;
            
            alert(`⚽ Você clicou para ler: "${postTitle}"\n\nEm um sistema real, você seria redirecionado para a página completa do artigo!`);
        });
    });

    // 3. ROLAGEM SUAVE PARA OS LINKS DO MENU
    const navLinks = document.querySelectorAll("header nav ul li a");

    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            const targetId = link.getAttribute("href");

            // Verifica se o link é uma âncora interna (começa com #)
            if (targetId.startsWith("#")) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }
            }
        });
    });
});