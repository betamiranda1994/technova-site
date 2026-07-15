# TechNova Website

Este é o site corporativo premium da **TechNova**, desenvolvido utilizando tecnologias web modernas para apresentar os serviços, diferenciais, portfólio, depoimentos, planos de preços, FAQ, blog e formulário de contato da empresa.

## Tecnologias Utilizadas

- **React 18** com **TypeScript**
- **Vite** (servidor de desenvolvimento rápido)
- **Tailwind CSS 3.4** (estilização moderna e responsiva)
- **Framer Motion** (animações premium e transições de página)
- **Lucide React** (pacote de ícones vetoriais modernos)
- **React Router 6** (gerenciamento de rotas do site e blog)

## Funcionalidades Principais

1. **Página Inicial (Hero)**: Headline impactante, botões de ação rápidos (orçamento e WhatsApp).
2. **Sobre Nós**: Missão, Visão, Valores estruturados de maneira interativa.
3. **Serviços**: Grid interativo com os 8 principais serviços oferecidos pela empresa.
4. **Diferenciais**: Destaques de suporte, atendimento e segurança.
5. **Portfólio com Filtro**: Projetos interativos filtráveis por categorias (Sites, Mobile, IA, Cloud, etc.) e modal de detalhes.
6. **Depoimentos**: Quotes de clientes reais/fictícios sobre parcerias bem-sucedidas.
7. **Tabela de Preços**: Planos detalhados (Startup, Growth, Enterprise).
8. **FAQ Accordion**: Resposta rápida para as principais dúvidas de clientes de forma limpa.
9. **Blog Integrado**: Feed de notícias e artigos com leitura de posts detalhada.
10. **Contato**: Formulário com validações integradas e simulação de envio de lead.

## Como Executar Localmente

### Pré-requisitos
Como este ambiente utiliza uma versão portable de **Node.js v20.11.1 (LTS)** localizada na pasta local `.node/`, utilize os comandos abaixo apontando para o binário local.

### Instalar Dependências
```bash
.node/npm.cmd install
```

### Executar em Modo Desenvolvimento
```bash
.node/npm.cmd run dev
```
O site estará disponível no endereço: `http://localhost:5173`.

### Compilar para Produção (Build)
```bash
.node/npm.cmd run build
```
O build estático compilado e otimizado será gerado na pasta `dist/`.
