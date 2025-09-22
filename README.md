# 🌐 Front-End - Pessoas API

Frontend desenvolvido em **React** com **Next.js**, consumindo a API de Pessoas.  
Implementa autenticação, formulários validados e estilização moderna com Tailwind.

## 🚀 Tecnologias Utilizadas

- **React 18** + **Next.js 14**
- **Axios** → requisições HTTP para a API
- **React Hook Form** → gerenciamento de formulários
- **Zod** → validação de dados
- **Tailwind CSS** → estilização moderna e responsiva
- **Lucide Icons** → ícones leves

## 📐 Organização do Projeto

- **`app/`** → páginas e rotas  
- **`components/`** → componentes reutilizáveis (ex.: formulários, tabelas, cards)  
- **`schemas/`** → validações com Zod  
- **`services/`** → configuração do Axios  
- **`styles/`** → setup do Tailwind  

## 🔑 Funcionalidades

- **Autenticação com JWT** (login e registro)  
- **CRUD de Pessoas** (listar, buscar, criar, editar e excluir)  
- **Formulários com validação** (React Hook Form + Zod)  
- **UI moderna** (Tailwind CSS + Next.js App Router)  

## 📦 Como Rodar

1. Clonar repositório
   ```bash
   git clone https://github.com/seu-usuario/pessoas-frontend.git
   cd pessoas-frontend
   ```

2. Instalar dependências
   ```bash
   npm install
   ```

3. Rodar em dev
   ```bash
   npm run dev
   ```

4. Acessar em  
   👉 <http://localhost:3000>

## 🔗 Integração com a API

As chamadas são feitas para:  
👉 <a href="https://pessoasapi-victor.azurewebsites.net/swagger" target="_blank">https://pessoasapi-victor.azurewebsites.net/swagger</a>

## 📜 Scripts

- `npm run dev` → desenvolvimento  
- `npm run build` → build produção  
- `npm start` → rodar produção  
- `npm run lint` → lint do código  

---
