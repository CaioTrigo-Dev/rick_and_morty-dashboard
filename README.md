🛸 Rick and Morty - Dashboard
!

Um dashboard interativo construído com React e TypeScript que consome a API oficial do Rick and Morty. O projeto foi desenvolvido com foco em tipagem estrita, organização de pastas seguindo o padrão MVC adaptado e boas práticas de desenvolvimento.

🚀 Tecnologias
React (Vite)

TypeScript (Interfaces, Generics, Enums)

CSS Modules (ou Tailwind, o que você preferir)

React Router Dom (Navegação)

Fetch API (Consumo de dados)

🏗️ Arquitetura
O projeto segue uma estrutura inspirada no MVC (Model-View-Controller) para garantir a separação de responsabilidades:

Models (/@types): Definição das interfaces e tipos globais.

Views (/pages & /components): Componentes de interface e telas da aplicação.

Controllers (/hooks): Custom Hooks que gerenciam a lógica de estado e efeitos.

Services (/services): Camada de acesso a dados externa.

🛠️ Funcionalidades
Listagem de Personagens: Busca dinâmica de dados da API.

Filtro em Tempo Real: Filtragem por nome, espécie e status (Alive, Dead, Unknown).

Dashboard de Estatísticas: Exibição de métricas rápidas sobre o universo da série.

Detalhes Avançados: Página dedicada com informações completas de cada personagem.

Responsividade: Design adaptável para dispositivos móveis e desktop.

📝 Aprendizados de TypeScript
Durante o desenvolvimento, foram aplicados conceitos fundamentais de TS, como:

Interfaces & Types: Para garantir a integridade dos dados da API.

Union Types: Para restringir valores específicos (ex: Status do personagem).

Generics: Utilizados na camada de serviço para chamadas de API reutilizáveis.

Readonly: Para proteger IDs e dados que não devem ser mutados.

🏁 Como rodar o projeto
Clone o repositório:

Bash
git clone https://github.com/CaioTrigo-dev/rick-and-morty-dashboard.git
Instale as dependências:

Bash
npm install
Inicie o servidor:

Bash
npm run dev