# 🌤️ Previsão do Tempo | Cyber

Um aplicativo web moderno e responsivo para consulta de previsão do tempo, desenvolvido com foco em performance e uma estética premium (Glassmorphism e paleta Monocromática Vibrante).

## 🚀 Funcionalidades
- **Busca Precisa:** Conversão de nome de cidade em coordenadas geográficas.
- **Clima em Tempo Real:** Dados de temperatura atualizados consumindo a API Open-Meteo.
- **Variáveis Adicionais:** Exibição de umidade relativa, velocidade do vento e volume de precipitação para um painel meteorológico completo.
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

### 1. Execute o script de testes:
 ```bash
  npm test
```

## 🛡️ Auditoria de Segurança, Privacidade e Licenciamento
Privacidade (Zero Data Collection): O aplicativo realiza requisições HTTPS diretas para as APIs sem coletar, interceptar ou armazenar cookies, dados de localização ou informações de sessão do usuário. A geocodificação é baseada em text-input (busca manual) e não em rastreamento de GPS.

Segurança: Como se trata de uma aplicação client-side que utiliza APIs públicas sem chaves de acesso (API Keys), não há risco de exposição de credenciais sensíveis no código-fonte.

Conformidade Legal: Todos os componentes de terceiros operam dentro de suas respectivas licenças (MIT e SIL OFL 1.1). Os dados climáticos atribuem crédito explícito à Open-Meteo conforme exigido por sua licença CC BY 4.0. Consulte os arquivos LICENSE e NOTICE.md para mais detalhes.

👨🏻 Autor
Desenvolvido por Kaue Dota da Costa.
