const boton = document.querySelector('.btnFrase');
const parrafo = document.querySelector('.parrafo');

boton.addEventListener('click', () => {
  getapi(apiUrl);
});

const apiUrl = 'https://cors-anywhere.herokuapp.com/https://zenquotes.io/api/random';

async function getapi(url){
  const response = await fetch(url);
  var data = await response.json();
  console.log(data);
  parrafo.innerHTML = `"${data[0].q}" <br> <strong>${data[0].a}</strong>`
}