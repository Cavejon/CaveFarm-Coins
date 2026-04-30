# 🚀 CaveFarm — Crypto Dashboard

CaveFarm é um dashboard moderno e interativo para acompanhamento do mercado de criptomoedas em tempo real. Desenvolvido com foco em alta performance, UI/UX premium (estética Dark/Glassmorphism) e boas práticas de arquitetura Front-End.

## ✨ Funcionalidades

- **Visão Geral do Mercado**: Dados globais atualizados (Market Cap, Volume 24h, Dominância do BTC).
- **Gráficos Interativos**: Renderização do histórico de preços de 30 dias de forma customizada e de alta performance utilizando **HTML5 Canvas** puro.
- **Destaque de Ativos**: Exibição das criptomoedas mais comercializadas do mercado em cards flutuantes.
- **Busca em Tempo Real**: Filtro instantâneo no grid para encontrar qualquer criptomoeda pelo nome ou símbolo.
- **Integração Real (Live Data)**: Consumo da API pública da [CoinCap](https://coincap.io/) utilizando RxJS e Observables para lidar com fluxos assíncronos.

## 🛠️ Tecnologias Utilizadas

- **[Angular](https://angular.dev/)** (Standalone Components)
- **TypeScript**
- **RxJS** (Programação Reativa, Observables, Pipes, Maps)
- **Tailwind CSS** / **SCSS** (Estilização responsiva e componentizada)
- **HTML5 Canvas API**

## 🏗️ Arquitetura do Projeto

O projeto foi refatorado e construído seguindo o rigoroso padrão **Smart Components vs. Presentational (Dumb) Components**:

- **Smart Component (`HomeComponent`)**: Age como o "Gerente" da página. Responsável por lidar com injeção de dependências (`CryptoService`), gerenciar o estado da aplicação, realizar os *subscribes* nos fluxos de dados e distribuí-los pela tela.
- **Dumb Components (`HomeHero`, `HomeChart`, `HomeGrid`, `HomeAbout`)**: Focados exclusivamente na camada de visualização. Recebem dados de forma reativa via `@Input()` e notificam o pai de ações do usuário via `@Output()`, tornando o código extremamente modular, reutilizável e fácil de dar manutenção.

## 🚀 Como executar o projeto localmente

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/seu-usuario/cavefarm.git
   cd cavefarm
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm start
   # ou
   ng serve
   ```

4. Acesse no seu navegador: `http://localhost:4200`

## 👨‍💻 Autor

Desenvolvido por **Pedro Lucas Cavejon**
- [LinkedIn](https://www.linkedin.com/in/pedrolcavejon/)
- [GitHub](https://github.com/Cavejon)