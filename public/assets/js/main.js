import { ProdutoService } from "../../services/produto-service";

const produtoService = new ProdutoService();

function main(){
    produtoService.criarProduto
}

window.addEventListener("load", main);