// Importa os decorators e recursos necessários do NestJS
// Body -> captura dados enviados no corpo da requisição
// Controller -> define uma classe como controller
// Get -> cria uma rota GET
// Post -> cria uma rota POST
import { Body, Controller, Get, Post } from '@nestjs/common';

// Importa o service responsável pela lógica de negócio
import { ProdutosService } from './produtos.service';

// Define um tipo Produto para garantir que os dados
// possuam a estrutura esperada pelo TypeScript
type Produto = {
  id: number;
  nome: string;
};

// Define a rota base deste controller
// Todas as rotas aqui começarão com /produtos
@Controller('produtos')
export class ProdutosController {
  constructor(private readonly produtosService: ProdutosService) {}
  // Injeta o ProdutosService dentro do controller
  // O NestJS cria automaticamente uma instância do service
  @Get()
  listar() {
    return this.produtosService.listarProdutos();
  }
  // Define uma rota GET
  // URL: http://localhost:3000/produtos
  // Chama o método do service responsável por listar os produtos

  @Post()
  cadastrar(@Body() produto: Produto) {
    return this.produtosService.cadastrarProduto(produto); // Envia os dados recebidos para o service realizar o cadastro
  }
  // Define uma rota POST
  // URL: http://localhost:3000/produtos
}

// Neste exemplo:
// @Controller('produtos') define a rota base /produtos.
// @Get() cria o endpoint para listar produtos.
// @Post() cria o endpoint para cadastrar produtos.
// @Body() captura os dados enviados pelo cliente.
// ProdutosService contém a lógica de negócio da aplicação.
