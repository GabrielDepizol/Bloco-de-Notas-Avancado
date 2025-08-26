const notaPrincipal = document.querySelector('#nota-principal');
const rascunho = document.querySelector('#rascunho');
const btnExportar = document.querySelector('#btn-exportar');
const btnLimpar = document.querySelector('#btn-limpar');
const btnLimparRascunho = document.querySelector('#btn-limpar-rascunho');

// CARREGAR DADOS SALVOS 
notaPrincipal.value = localStorage.getItem('nota-principal') || '';
rascunho.value = sessionStorage.getItem('rascunho') || '';

// SALVAR VALORES AO DIGITAR 
notaPrincipal.addEventListener('input', () => {localStorage.setItem('nota-principal', notaPrincipal.value);});

rascunho.addEventListener('input', () => {sessionStorage.setItem('rascunho', rascunho.value);});

// EXPORTAR NOTA PRINCIPAL
btnExportar.addEventListener('click', () => {
    const conteudo = notaPrincipal.value;
    if (!conteudo.trim()) { alert("Não há nada para exportar."); return; }

    const blob = new Blob([conteudo], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'anotacao.txt';
    a.click();

    URL.revokeObjectURL(url);
});

// LIMPAR NOTA PRINCIPAL 
btnLimpar.addEventListener('click', () => {notaPrincipal.value = '';localStorage.removeItem('nota-principal');});

// LIMPAR RASCUNHO
btnLimparRascunho.addEventListener('click', () => {rascunho.value = '';sessionStorage.removeItem('rascunho');});