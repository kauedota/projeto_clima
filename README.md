# 🌤️ Previsão do Tempo | Cyber

Um aplicativo web moderno e responsivo para consulta de previsão do tempo, desenvolvido com foco em performance e uma estética premium (Glassmorphism e paleta Monocromática Vibrante).

## 🚀 Funcionalidades
- **Busca Precisa:** Conversão de nome de cidade em coordenadas geográficas precisas.
- **Clima em Tempo Real:** Dados de temperatura atualizados consumindo a API Open-Meteo.
- **Tematização Dinâmica:** Alternância automática entre temas Claro e Escuro baseada no fuso horário e estado (dia/noite) da cidade consultada.
- **Design de Alto Nível:** Interface limpa com efeitos de desfoque (blur), gradientes e feedback visual ao usuário.

## 🛠️ Tecnologias Utilizadas
- **HTML5 & CSS3:** Estruturação semântica e estilização avançada (Variáveis, Flexbox, Animações).
- **JavaScript (ES6+):** Lógica assíncrona com `Fetch API` e `Async/Await`.
- **Jest & JSDOM:** Ambiente de testes unitários para garantir a confiabilidade da aplicação.
- **APIs & Bibliotecas:**
  - [Open-Meteo API](https://open-meteo.com/) (Dados meteorológicos e Geocodificação)
  - [Weather Icons](https://erikflowers.github.io/weather-icons/) (Ícones dinâmicos)

## ⚙️ Como Executar o Projeto

### Pré-requisitos
Para rodar a interface, basta um navegador web moderno. Para executar os testes, é necessário ter o [Node.js](https://nodejs.org/) instalado.

### Rodando a Aplicação
1. Clone este repositório em sua máquina local.
2. Abra o arquivo `index.html` em seu navegador.
3. Digite o nome de uma cidade e pressione a tecla *Enter*.

### Rodando os Testes Unitários
1. Abra o terminal na raiz do projeto.
2. Instale as dependências:
   ```bash
   npm install