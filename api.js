const inputCidade = document.getElementById('city-input');
const btnBuscar = document.getElementById('search-btn');
const containerResultado = document.getElementById('weather-result');
const elementoNomeCidade = document.getElementById('city-name');
const elementoTemperatura = document.getElementById('temperature');
const elementoDescricao = document.getElementById('weather-description');
const elementoData = document.getElementById('current-date');
const elementoIcone = document.getElementById('weather-icon');
const body = document.body;

// Dicionário de Códigos de Clima da Open-Meteo
const climaMap = {
    0: { desc: 'Céu limpo', iconDay: 'wi-day-sunny', iconNight: 'wi-night-clear' },
    1: { desc: 'Principalmente limpo', iconDay: 'wi-day-cloudy', iconNight: 'wi-night-alt-cloudy' },
    2: { desc: 'Parcialmente nublado', iconDay: 'wi-day-cloudy-high', iconNight: 'wi-night-alt-cloudy-high' },
    3: { desc: 'Nublado', iconDay: 'wi-cloudy', iconNight: 'wi-cloudy' },
    45: { desc: 'Neblina', iconDay: 'wi-day-fog', iconNight: 'wi-night-fog' },
    48: { desc: 'Nevoeiro depositando geada', iconDay: 'wi-day-fog', iconNight: 'wi-night-fog' },
    51: { desc: 'Garoa leve', iconDay: 'wi-day-sprinkle', iconNight: 'wi-night-alt-sprinkle' },
    53: { desc: 'Garoa moderada', iconDay: 'wi-day-showers', iconNight: 'wi-night-alt-showers' },
    55: { desc: 'Garoa densa', iconDay: 'wi-rain', iconNight: 'wi-rain' },
    61: { desc: 'Chuva leve', iconDay: 'wi-day-rain', iconNight: 'wi-night-alt-rain' },
    63: { desc: 'Chuva moderada', iconDay: 'wi-rain', iconNight: 'wi-rain' },
    65: { desc: 'Chuva forte', iconDay: 'wi-rain-wind', iconNight: 'wi-rain-wind' },
    80: { desc: 'Pancadas de chuva leve', iconDay: 'wi-day-showers', iconNight: 'wi-night-alt-showers' },
    81: { desc: 'Pancadas de chuva moderada', iconDay: 'wi-day-storm-showers', iconNight: 'wi-night-alt-storm-showers' },
    82: { desc: 'Pancadas de chuva violenta', iconDay: 'wi-thunderstorm', iconNight: 'wi-thunderstorm' },
    95: { desc: 'Tempestade leve/moderada', iconDay: 'wi-storm-showers', iconNight: 'wi-storm-showers' },
    96: { desc: 'Tempestade com granizo leve', iconDay: 'wi-day-hail', iconNight: 'wi-night-alt-hail' },
    99: { desc: 'Tempestade com granizo forte', iconDay: 'wi-hail', iconNight: 'wi-hail' }
};

btnBuscar.addEventListener('click', () => {
    const cidade = inputCidade.value.trim();
    if (cidade !== '') {
        buscarDadosClima(cidade);
    } else {
        alert('Por favor, digite o nome de uma cidade.');
    }
});

inputCidade.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        btnBuscar.click();
    }
});

function formatarDataAtual() {
    const opcoes = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
    const data = new Date();
    return data.toLocaleDateString('pt-BR', opcoes);
}

/**
 * @fileoverview Script principal para buscar e exibir dados meteorológicos consumindo a API Open-Meteo.
 */

/**
 * Busca os dados climáticos de uma cidade específica, converte o nome em coordenadas 
 * e atualiza a interface do usuário com a temperatura, descrição e ícone adequado.
 *
 * @async
 * @param {string} cidade - O nome da cidade a ser pesquisada (ex: "São Paulo").
 * @returns {Promise<void>} Não retorna valor, mas atualiza o DOM com os dados do clima.
 * @throws {Error} Lança um erro se a requisição HTTP para as APIs de geocodificação ou clima falhar.
 *
 * @example
 * // Exemplo de uso interno ao acionar a busca:
 * buscarDadosClima("Tóquio");
 */

async function buscarDadosClima(cidade) {
    try {
        const urlGeocoding = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cidade)}&count=1&language=pt`;
        const respostaGeocoding = await fetch(urlGeocoding);
        
        if (!respostaGeocoding.ok) throw new Error('Falha na API de geocodificação');
        
        const dadosGeocoding = await respostaGeocoding.json();

        if (!dadosGeocoding.results || dadosGeocoding.results.length === 0) {
            alert('Cidade não encontrada. Tente novamente.');
            containerResultado.style.display = 'none';
            return;
        }

        const { latitude, longitude, name, country } = dadosGeocoding.results[0];

        // URL atualizada para buscar variáveis adicionais (current)
        const urlClima = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,is_day,weather_code`;
        const respostaClima = await fetch(urlClima);
        
        if (!respostaClima.ok) throw new Error('Falha na API de clima');
        
        const dadosClima = await respostaClima.json();
        
        // Extraindo os novos dados do objeto 'current'
        const { 
            temperature_2m: temperature, 
            weather_code: weathercode, 
            is_day, 
            relative_humidity_2m: humidity, 
            wind_speed_10m: windspeed, 
            precipitation 
        } = dadosClima.current;

        // Atualizar textos principais
        elementoNomeCidade.textContent = `${name}, ${country}`;
        elementoTemperatura.textContent = `${Math.round(temperature)}°C`;
        elementoData.textContent = formatarDataAtual();
        
        // Atualizar Variáveis Adicionais
        document.getElementById('humidity').textContent = `${humidity}%`;
        document.getElementById('wind').textContent = `${windspeed.toFixed(1)} km/h`;
        document.getElementById('precipitation').textContent = `${precipitation} mm`;
        
        // Determinar ícone, descrição e tema
        const infoClima = climaMap[weathercode] || { desc: 'Desconhecido', iconDay: 'wi-na', iconNight: 'wi-na' };
        
        elementoDescricao.textContent = infoClima.desc;
        elementoIcone.className = `wi ${is_day === 1 ? infoClima.iconDay : infoClima.iconNight}`;

        if (is_day === 1) {
            body.classList.add('light-mode');
            body.classList.remove('dark-mode');
        } else {
            body.classList.add('dark-mode');
            body.classList.remove('light-mode');
        }

        containerResultado.style.display = 'flex';

    } catch (erro) {
        console.error('Erro de rede ou na API:', erro);
        alert('Ocorreu um erro ao buscar as informações. Verifique sua conexão e tente novamente.');
    }
}

// Exportando a função para o Jest conseguir testar no ambiente Node.js
if (typeof module !== 'undefined') {
    module.exports = { buscarDadosClima };
}