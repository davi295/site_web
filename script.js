
function mostrarPagina(pagina) {
   
    document.querySelectorAll('.pagina').forEach(p => {
        p.classList.remove('ativa');
    });
    
    
    document.querySelectorAll('.navegacao a').forEach(a => {
        a.classList.remove('active');
    });
    
    
    document.getElementById(pagina).classList.add('ativa');
    
    
    const navId = pagina === 'como-funciona' ? 'nav-como' : 'nav-' + pagina;
    document.getElementById(navId).classList.add('active');
}


document.getElementById('form-login').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Login realizado! Redirecionando para a página inicial...');
    mostrarPagina('home');
});


document.getElementById('form-cadastro').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Cadastro realizado com sucesso! Bem-vindo à EcoConecta!');
    mostrarPagina('home');
});


document.querySelectorAll('input, select').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
});