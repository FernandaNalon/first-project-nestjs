// Importa o decorator Injectable do NestJS
// Ele permite que esta classe seja injetada em outras partes da aplicação
import { Injectable } from '@nestjs/common';

// Define o tipo Produto
// Todo produto deverá possuir:
// - id (número)
// - nome (texto)
type Produto = {
  id: number;
  nome: string;
};

// Informa ao NestJS que esta classe é um Service
// Services normalmente armazenam as regras de negócio da aplicação
@Injectable()
export class ProdutosService {
  // Simula um banco de dados em memória
  // O array é privado para que só possa ser acessado
  // pelos métodos da própria classe
  private produtos: Produto[] = [
    { id: 1, nome: 'Notebook' },
    { id: 2, nome: 'Mouse' },
  ];

  // Método responsável por retornar todos os produtos
  listarProdutos() {
    return this.produtos;
  }

  // Método responsável por cadastrar um novo produto
  cadastrarProduto(produto: Produto) {
    // Adiciona o novo produto ao array
    this.produtos.push(produto);
    // Retorna uma mensagem de confirmação
    return {
      mensagem: 'Produto cadastrado com sucesso',
      // Retorna também o produto cadastrado
      produto: produto,
    };
  }
}

// Neste exemplo:
// O array produtos simula um banco de dados.
// O método listarProdutos() devolve todos os produtos cadastrados.
// O método cadastrarProduto() adiciona um novo produto ao array.
// O decorator @Injectable() permite que o NestJS disponibilize este Service para outras classes, como Controllers.
