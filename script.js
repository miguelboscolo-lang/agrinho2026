// Seleciona o botão de alternar tema
const botaoTema = document.getElementById('btn-tema');

// Adiciona um evento de clique ao botão
botaoTema.addEventListener('click', () => {
    // Alterna a classe 'dark-mode' no corpo da página (body)
    document.body.classList.toggle('dark-mode');
    
    // Altera o texto do botão dependendo do modo ativo
    if (document.body.classList.contains('dark-mode')) {
        botaoTema.textContent = 'Alternar Modo Claro';
    } else {
        botaoTema.textContent = 'Alternar Modo Escuro';
    }
});
