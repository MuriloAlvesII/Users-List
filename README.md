# UserList IFRN

Uma aplicação web desenvolvida com React para testa o consumo de uma API e exibir as informações em cards responsivos.

# Foto da aplicação funcionando

<p align="center"> <img width="1917" height="1078" alt="Captura de tela 2026-08-25 233424" src="https://github.com/user-attachments/assets/1d0b7d86-993e-4fec-a7e9-b5c05b6b429c" /> </p>

# Sobre o projeto

O UserList IFRN busca dados de usuários através da API DummyJSON e apresenta as informações de forma organizada em cards.

Cada card exibe:

- Nome do usuário
- Idade
- Gênero
- E-mail
- Telefone
- Empresa
- Cargo
- Cidade e estado
- Foto do usuário

A quantidade de cards por linha se adapta automaticamente à largura da tela.

# Tecnologias

- React
- JavaScript
- HTML
- CSS
- Vite
- DummyJSON API

# API

Os dados dos usuários são obtidos através da:

DummyJSON

https://dummyjson.com/users

# Como executar

Clone o repositório:
```bash
  git clone https://github.com/MuriloAlvesII/Users-List.git
```
Entre na pasta do projeto:
```bash
  cd User-List
```
Instale as dependências:
```bash
  npm install
```
Execute o projeto:
```bash
  npm run dev
```
Depois, acesse o endereço mostrado pelo Vite no terminal.

# Estrutura do projeto
```text
UserList-IFRN/
├── src/
│   ├── componentes/
│   │   ├── User.jsx
│   │   └── UserCard.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── package.json
└── README.md
```
# Objetivo

Este projeto foi desenvolvido como uma prática de React, principalmente para aprender:

- Componentização
- Props
- useState
- useEffect
- Consumo de APIs
- fetch
- Renderização de listas com .map()
- CSS responsivo
- Organização de componentes

# Autor

Desenvolvido por Murilo Alves de Lima como projeto de aprendizado em React, no curso de Informática do IFRN.

- GitHub: [@MuriloAlvesII](https://github.com/MuriloAlvesII)
- Projeto: [UserList IFRN](https://github.com/MuriloAlvesII/Users-List.git)
