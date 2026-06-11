// JavaScript para botão interativo
const button = document.getElementById('infoButton');
const moreInfo = document.getElementById('moreInfo');

button.addEventListener('click', () => {
    if (moreInfo.style.display === 'none') {
        moreInfo.style.display = 'block';
        button.textContent = "Ocultar informações";
    } else {
        moreInfo.style.display = 'none';
        button.textContent = "Clique para saber mais";
    }
});