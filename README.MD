<div align="center">

  <h1 align="center"><strong>🏎️ API Formula 1 - 2026 Season</strong></h1>
  <p align="center">
    Uma API leve e eficiente para consultar dados da temporada 2026 de Fórmula 1, construída com <b>Node.js</b>, <b>Fastify</b> e <b>TypeScript</b>.
  </p>

</div>

<br />

<div align="center">

  ![TypeScript version](https://img.shields.io/badge/TypeScript-5.4-blue.svg)
  ![Node.js version](https://img.shields.io/badge/Node.js-%3E%3D%2020.00-blue.svg)
  ![Fastify](https://img.shields.io/badge/Fastify-5.10-000000)
  ![License](https://img.shields.io/badge/license-ISC-green)

</div>

---

## 📋 Sobre o Projeto

Este projeto foi desenvolvido como desafio final do bootcamp **Sem Parar Corpay - Back-end do Zero a Prática** da [Digital Innovation One (DIO)](https://www.dio.me/).

A API disponibiliza dados atualizados da **temporada 2026 de Fórmula 1**, incluindo informações sobre times (construtores) e pilotos. Os dados foram extraídos do grid oficial da temporada 2026, que conta com grandes mudanças regulamentares, incluindo a estreia da **Audi** como equipe de fábrica, a entrada da **Cadillac** como o 11º time do grid, e o retorno da **Ford** como fornecedora de motores.

### Piloto Brasileiro 🇧🇷

A API inclui o piloto brasileiro **Gabriel Bortoleto**, que compete pela equipe **Audi** na temporada 2026.

---

## 🚀 Tecnologias Utilizadas

### 📦 Dependências

- **[Fastify](https://www.fastify.io/)** (v5.10) - Framework web rápido e eficiente para Node.js
- **[@fastify/cors](https://github.com/fastify/fastify-cors)** (v11.3) - Plugin de CORS para Fastify
- **[TypeScript](https://www.typescriptlang.org/)** (v5.4) - Superset JavaScript para desenvolvimento em escala
- **[tsx](https://www.npmjs.com/package/tsx)** - Execução de TypeScript no Node.js
- **[tsup](https://www.npmjs.com/package/tsup)** - Bundler TypeScript baseado em esbuild

### 📄 Arquivos de Configuração

- `.gitignore` - Ignora pastas como `node_modules`, `dist/` e `.env`
- `.env` - Variáveis de ambiente (porta do servidor)
- `tsconfig.json` - Configurações do TypeScript

---

## 🏗️ Passo a Passo da Construção

### 1. Setup Inicial com Boilerplate

O projeto começou a partir de um [boilerplate TypeScript](https://github.com/felipeAguiarCode/node-blue-boilerplate) fornecido pelo instrutor **Felipe Aguiar**, que já incluía configurações básicas como:

- TypeScript configurado
- Scripts de desenvolvimento (`start:dev`, `start:watch`)
- Estrutura de pastas inicial

### 2. Instalação do Fastify e CORS

```bash
npm install fastify @fastify/cors
```

O **Fastify** foi escolhido como framework web por sua performance superior e baixa sobrecarga em comparação com outras opções como Express. O **CORS** foi adicionado para permitir que a API seja consumida por aplicações front-end de diferentes origens.

### 3. Criação dos Endpoints

Foram criados **4 endpoints** principais:

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/teams` | Retorna todos os times da temporada 2026 |
| `GET` | `/teams/:id` | Retorna um time específico pelo ID |
| `GET` | `/drivers` | Retorna todos os pilotos da temporada 2026 |
| `GET` | `/drivers/:id` | Retorna um piloto específico pelo ID |

### 4. Dados da Temporada 2026

Os dados foram extraídos do grid oficial da **temporada 2026 de Fórmula 1**, que inclui:

- **10 equipes** (Red Bull Racing, Ferrari, McLaren, Mercedes, Aston Martin, Alpine, Haas, Williams, Audi, Racing Bulls)
- **10 pilotos** (incluindo o brasileiro Gabriel Bortoleto na Audi)

### 5. Configuração de CORS

O CORS foi configurado para aceitar requisições de qualquer origem (`origin: "*"`), facilitando o desenvolvimento e testes.

### 6. Modularização (Expansão Futura)

O projeto foi estruturado de forma que pode ser facilmente expandido:
- Os dados podem ser movidos para arquivos separados
- As rotas podem ser organizadas em módulos
- Um banco de dados pode ser integrado futuramente

---

## ⚡ Como Executar

### Pré-requisitos

- [Node.js v20+](https://nodejs.org/en/)
- [NPM v10+](https://www.npmjs.com/)

### Passos

```bash
# Clone o repositório
$ git clone https://github.com/oiyancode/api-formula-1.git

# Entre no diretório
$ cd api-formula-1

# Instale as dependências
$ npm install

# Execute em modo de desenvolvimento
$ npm run start:dev

# Ou com reload automático
$ npm run start:watch
```

O servidor será iniciado na porta **3333** (ou na porta definida no arquivo `.env`).

---

## 📡 Endpoints da API

### Listar todos os times

```http
GET http://localhost:3333/teams
```

**Resposta (200):**
```json
[
  [
    { "id": 1, "name": "Red Bull Racing", "base": "Milton Keynes, United Kingdom" },
    { "id": 2, "name": "Ferrari", "base": "Maranello, Italy" },
    { "id": 3, "name": "McLaren", "base": "Woking, United Kingdom" },
    { "id": 4, "name": "Mercedes", "base": "Brackley, United Kingdom" },
    { "id": 5, "name": "Aston Martin", "base": "Silverstone, United Kingdom" },
    { "id": 6, "name": "Alpine", "base": "Enstone, United Kingdom" },
    { "id": 7, "name": "Haas", "base": "Kannapolis, United States" },
    { "id": 8, "name": "Williams", "base": "Grove, United Kingdom" },
    { "id": 9, "name": "Audi", "base": "Hinwil, Switzerland" },
    { "id": 10, "name": "Racing Bulls", "base": "Faenza, Italy" }
  ]
]
```

### Listar todos os pilotos

```http
GET http://localhost:3333/drivers
```

**Resposta (200):**
```json
[
  [
    { "id": 1, "name": "Max Verstappen", "team": "Red Bull Racing" },
    { "id": 2, "name": "Lewis Hamilton", "team": "Ferrari" },
    { "id": 3, "name": "Lando Norris", "team": "McLaren" },
    { "id": 4, "name": "Charles Leclerc", "team": "Ferrari" },
    { "id": 5, "name": "George Russell", "team": "Mercedes" },
    { "id": 6, "name": "Kimi Antonelli", "team": "Mercedes" },
    { "id": 7, "name": "Oscar Piastri", "team": "McLaren" },
    { "id": 8, "name": "Fernando Alonso", "team": "Aston Martin" },
    { "id": 9, "name": "Pierre Gasly", "team": "Alpine" },
    { "id": 10, "name": "Gabriel Bortoleto", "team": "Audi" }
  ]
]
```

### Buscar time por ID

```http
GET http://localhost:3333/teams/1
```

**Resposta (200):**
```json
{
  "team": { "id": 1, "name": "Red Bull Racing", "base": "Milton Keynes, United Kingdom" }
}
```

**Resposta (404) - Time não encontrado:**
```json
{
  "message": "Team Not Found"
}
```

### Buscar piloto por ID

```http
GET http://localhost:3333/drivers/10
```

**Resposta (200):**
```json
{
  "driver": { "id": 10, "name": "Gabriel Bortoleto", "team": "Audi" }
}
```

**Resposta (404) - Piloto não encontrado:**
```json
{
  "message": "Driver Not Found"
}
```

---

## 🛠️ Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dist` | Compila TypeScript para JavaScript na pasta `dist` |
| `npm run start:dev` | Executa o servidor em modo desenvolvimento |
| `npm run start:watch` | Executa com reload automático em alterações |
| `npm run start:dist` | Compila e executa a versão compilada |

---

## 📤 Como Publicar no GitHub

```bash
# Inicialize o repositório git (se ainda não fez)
$ git init

# Adicione todos os arquivos
$ git add .

# Faça o primeiro commit
$ git commit -m "feat: initial commit - API Formula 1 2026"

# Crie um repositório no GitHub e adicione a remote
$ git remote add origin https://github.com/oiyancode/api-formula-1.git

# Envie para o GitHub
$ git push -u origin main
```

---

## 👨‍💻 Autor

| [<img src="https://github.com/oiyancode.png" width="100"><br><sub>Jadson Yan</sub>](https://github.com/oiyancode) |
| :--------------------------------------------------------------------------------------------------------------: |
| [LinkedIn](https://www.linkedin.com/in/jadsonyan/) |

---

## 🎓 Créditos

- **[Felipe Aguiar](https://github.com/felipeAguiarCode)** - Instrutor do curso e criador do [boilerplate inicial](https://github.com/felipeAguiarCode/node-blue-boilerplate)
- **Digital Innovation One (DIO)** - Plataforma de ensino
- **Corpay** - Patrocinador do bootcamp

---

## 📚 Links Úteis

- [Fastify Documentation](https://www.fastify.dev/docs/latest/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Node.js Documentation](https://nodejs.org/en/docs/)
- [Fórmula 1 - Site Oficial](https://www.formula1.com/)
- [2026 F1 Season - Wikipedia](https://en.wikipedia.org/wiki/2026_Formula_One_World_Championship)
- [Digital Innovation One](https://www.dio.me/)
- [Boilerplate Original - node-blue-boilerplate](https://github.com/felipeAguiarCode/node-blue-boilerplate)
- [GitHub - Jadson Yan](https://github.com/oiyancode)
- [LinkedIn - Jadson Yan](https://www.linkedin.com/in/jadsonyan/)
- [GitHub - Felipe Aguiar](https://github.com/felipeAguiarCode)

---

## 📄 Licença

Este projeto está sob a licença ISC.