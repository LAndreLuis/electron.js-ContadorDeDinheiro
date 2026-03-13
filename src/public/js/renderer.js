// Seleciona os elementos
const button = document.getElementById('btnAdicionar');
const valorSpan = document.getElementById('valor');
const infoList = document.getElementById('info');
const buttonReset = document.getElementById('btnReset');

// Lista de moedas com seus ids e valores
const moedas = [
  { id: '5cent', valor: 0.05 },
  { id: '10cent', valor: 0.10 },
  { id: '25cent', valor: 0.25 },
  { id: '50cent', valor: 0.50 },
  { id: 'real', valor: 1 },
  { id: 'doisreais', valor: 2 },
  { id: 'cincoreais', valor: 5 },
  { id: 'dezreais', valor: 10 },
  { id: '20reais', valor: 20 },
  { id: '50reais', valor: 50 },
  { id: '100reais', valor: 100 },
  { id: '200reais', valor: 200 },
];

let total = 0;

button.addEventListener('click', () => {
  let soma = 0;
  let detalhes = [];

  moedas.forEach((moeda) => {
    const input = document.getElementById(moeda.id);
    const quantidade = parseInt(input.value) || 0;

    if (quantidade > 0) {
      const valorMoeda = quantidade * moeda.valor;
      soma += valorMoeda;
      detalhes.push(`R$ ${moeda.valor.toFixed(2)} x ${quantidade} = R$ ${valorMoeda.toFixed(2)}`);
    }

    input.value = ''; // limpa o input
  });

  total += soma;
  valorSpan.textContent = total.toFixed(2);


  detalhes.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    infoList.appendChild(li);
  });
});

buttonReset.addEventListener('click', () => {
  total = 0;
  valorSpan.textContent = '0.00';
  infoList.innerHTML = ''; // limpa a lista
});