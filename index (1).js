function func() {
    let nome = document.getElementById('nome').value;
    if (typeof(nome) !== 'string') {
        alert('dados incorretos');
    } else {
        alert('dados corretos');
    }
}
