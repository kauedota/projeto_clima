/**
 * @jest-environment jsdom
 */

// 1. Criamos o DOM simulado ANTES de importar o script principal
document.body.innerHTML = `
    <input id="city-input" value="São Paulo" />
    <button id="search-btn"></button>
    <div id="weather-result" style="display: none;"></div>
    <h2 id="city-name"></h2>
    <span id="temperature"></span>
    <p id="weather-description"></p>
    <p id="current-date"></p>
    <i id="weather-icon"></i>
    <strong id="humidity"></strong>
    <strong id="wind"></strong>
    <strong id="precipitation"></strong>
`;

// 2. Agora sim importamos a função (ela vai encontrar o document.getElementById perfeitamente)
const { buscarDadosClima } = require('../api.js');

// 3. Configuração dos mocks (Fetch e Alert) antes de cada teste
beforeEach(() => {
    global.fetch = jest.fn();
    global.alert = jest.fn();
    global.console.error = jest.fn();
});

// Limpamos o histórico após cada teste
afterEach(() => {
    jest.clearAllMocks();
});

describe('Testes Unitários - App de Clima', () => {

    test('1. Deve buscar dados corretamente para uma cidade válida', async () => {
        fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => ({
                results: [{ latitude: -23.55, longitude: -46.63, name: 'São Paulo', country: 'Brasil' }]
            })
        });
        
        // ATUALIZADO: Simulando a nova estrutura da API de Clima
        fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => ({
                current: { 
                    temperature_2m: 22.4, 
                    weather_code: 3, 
                    is_day: 1,
                    relative_humidity_2m: 81,
                    wind_speed_10m: 14.5,
                    precipitation: 0
                }
            })
        });

        await buscarDadosClima('São Paulo');

        expect(fetch).toHaveBeenCalledTimes(2);
        expect(document.getElementById('city-name').textContent).toBe('São Paulo, Brasil');
        expect(document.getElementById('temperature').textContent).toBe('22°C');
        expect(document.getElementById('humidity').textContent).toBe('81%');
        expect(document.getElementById('weather-result').style.display).toBe('flex');
    });

    test('2. Deve exibir alerta se a cidade não for encontrada na geocodificação', async () => {
        fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => ({ results: [] })
        });

        await buscarDadosClima('CidadeInexistenteXYZ');

        expect(global.alert).toHaveBeenCalledWith('Cidade não encontrada. Tente novamente.');
        expect(document.getElementById('weather-result').style.display).toBe('none');
    });

    test('3. Deve exibir erro se a API de geocodificação falhar', async () => {
        fetch.mockResolvedValueOnce({ ok: false });

        await buscarDadosClima('Rio de Janeiro');

        expect(console.error).toHaveBeenCalled();
        expect(global.alert).toHaveBeenCalledWith('Ocorreu um erro ao buscar as informações. Verifique sua conexão e tente novamente.');
    });

    test('4. Deve lidar com falha de conexão de rede (Promise rejected)', async () => {
        fetch.mockRejectedValueOnce(new Error('Falha na rede'));

        await buscarDadosClima('Curitiba');

        expect(console.error).toHaveBeenCalledWith('Erro de rede ou na API:', expect.any(Error));
        expect(global.alert).toHaveBeenCalledWith('Ocorreu um erro ao buscar as informações. Verifique sua conexão e tente novamente.');
    });

    test('5. Deve tratar erro se o formato do JSON mudar inesperadamente', async () => {
        fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => ({
                results: [{ latitude: 0, longitude: 0, name: 'Teste', country: 'Teste' }]
            })
        });
        
        fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => ({ erro_estranho: "formato quebrou" }) 
        });

        await buscarDadosClima('Teste');

        expect(console.error).toHaveBeenCalled();
        expect(global.alert).toHaveBeenCalledWith('Ocorreu um erro ao buscar as informações. Verifique sua conexão e tente novamente.');
    });

});