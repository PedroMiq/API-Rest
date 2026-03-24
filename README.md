# 📚 API de Gerenciamento de Livros - Trabalho UniFil

Esta API foi desenvolvida para a disciplina de Desenvolvimento de Aplicativos Móveis, focada em arquitetura **REST**, persistência de dados com **SQLite** e validações de entrada.

---

## 🛠️ Tecnologias Utilizadas
* **Node.js** e **Express**
* **SQLite** (via better-sqlite3) para persistência real de dados
* **Postman** para testes de endpoints

---

## 📋 Endpoints da API

### 1. Listar Todos os Livros
Retorna a lista completa de livros cadastrados no banco de dados.
* **Método:** `GET`
* **URL:** `http://localhost:3000/api/livros`
* **Resposta (200 OK):**
```json
[
  {
    "id": 1,
    "titulo": "O Senhor dos Anéis",
    "autor": "J.R.R. Tolkien",
    "ano": 1954,
    "genero": "Fantasia"
  }
]
```

### 2. Cadastrar Novo Livro
Adiciona um novo recurso ao banco de dados após passar pelas validações.

* **Método:** `POST`
* **URL:** `http://localhost:3000/api/livros`
* **Body (JSON):**
```json
{
  "titulo": "1984",
  "autor": "George Orwell",
  "ano": 1949,
  "genero": "Distopia"
}
```
* **Resposta (201 Created):** Retorna o objeto criado com o ID gerado pelo banco.

## 🛡️ Validações Implementadas
Para garantir a integridade dos dados, as seguintes validações foram aplicadas no endpoint POST:

* Campos Obrigatórios: A API verifica se titulo, autor, ano e genero foram enviados. Caso falte algum, retorna 400 Bad Request.
* Tipo de Dado: O campo ano é validado para garantir que seja um número (typeof ano === 'number').
* Consistência de Data: Implementada lógica que impede o cadastro de livros com ano de publicação superior ao ano atual + 1 (evitando erros de digitação de datas futuras).
* Tratamento de Erros: Uso de blocos try/catch para capturar falhas na conexão ou execução do banco de dados, retornando 500 Internal Server Error.

## 🧪 Testes no Postman
Os testes foram realizados utilizando a Collection anexa neste repositório (API-Livros.postman_collection.json).

* Status 201: Cadastro realizado com sucesso.
* Status 400: Erro de validação (campos vazios ou tipos incorretos).
* Status 200: Listagem de recursos persistidos.

Nota: Foram criados 5 recursos iniciais via POST para demonstrar a persistência no arquivo livros.db.

Desenvolvido por: Pedro Henrique (Repositório: https://github.com/PedroMiq/API-Rest.git)