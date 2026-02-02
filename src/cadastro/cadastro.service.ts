import { Injectable } from '@nestjs/common';

@Injectable()
export class CadastroService {
  private cadastros: any[] = [];

  listar() {
    return this.cadastros;
  }

  cadastrar(dados: any) {
    this.cadastros.push(dados);
    return {
      message: 'Cadastro realizado com sucesso',
      dados
    };
  }

  atualizar(id: number, dados: any) {
    this.cadastros[id] = dados;
    return {
      message: 'Cadastro atualizado',
      dados
    };
  }

  remover(id: number) {
    const removido = this.cadastros.splice(id, 1);
    return {
      message: 'Cadastro removido',
      dados: removido
    };
  }
}

