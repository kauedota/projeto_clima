// Selecionando os elementos do DOM
const inputCidade = document.getElementById('city-input');
const btnBuscar = document.getElementById('search-btn');
const containerResultado = document.getElementById('weather-result');
const elementoNomeCidade = document.getElementById('city-name');
const elementoTemperatura = document.getElementById('temperature');
const elementoDescricao = document.getElementById('weather-description');

// Adicionando o evento de clique no botão
btnBuscar.addEventListener('click', () => {
    const cidade = inputCidade.value.trim();
    if (cidade !== '') {
        buscarDadosClima(cidade);
    } else {
        alert('Por favor, digite o nome de uma cidade.');
    }
});

// Permitir busca ao pressionar a tecla "Enter"
inputCidade.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        btnBuscar.click();
    }
});

// Função principal para buscar os dados
async function buscarDadosClima(cidade) {
    try {
        // 1. Consultar a API de Geocodificação para obter Latitude e Longitude
        const urlGeocoding = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cidade)}&count=1&language=pt`;
        const respostaGeocoding = await fetch(urlGeocoding);
        const dadosGeocoding = await respostaGeocoding.json();

        // Validar se a cidade foi encontrada
        if (!dadosGeocoding.results || dadosGeocoding.results.length === 0) {
            alert('Cidade não encontrada. Tente novamente.');
            containerResultado.style.display = 'none';
            return;
        }

        const { latitude, longitude, name, country } = dadosGeocoding.results[0];

        // 2. Consultar a API de Clima usando as coordenadas obtidas
        const urlClima = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
        const respostaClima = await fetch(urlClima);
        const dadosClima = await respostaClima.json();

        const temperaturaAtual = dadosClima.current_weather.temperature;

        // 3. Exibir os dados no Frontend
        elementoNomeCidade.textContent = `${name}, ${country}`;
        elementoTemperatura.textContent = `${Math.round(temperaturaAtual)}°C`;
        
        // Texto temporário (será melhorado na etapa 2.1 com os ícones e descrições reais)
        elementoDescricao.textContent = "Condição atual"; 

        // Tornar o cartão de resultado visível
        containerResultado.style.display = 'flex';

    } catch (erro) {
        console.error('Erro na requisição:', erro);
        alert('Ocorreu um erro ao buscar as informações. Verifique sua conexão e tente novamente.');
    }
}