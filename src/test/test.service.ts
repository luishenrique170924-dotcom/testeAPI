import { Injectable } from '@nestjs/common';

@Injectable()
export class TestService {
  private items: any[] = [];

  findAll() {
    return this.items;
  }

  create(data: any) {
    this.items.push(data);
    return {
      message: 'Produto criado com sucesso',
      data
    };
  }

  update(id: number, data: any) {
    this.items[id] = data;
    return {
      message: 'atualizado com sucesso',
      data
    };
  }

  remove(id: number) {
    const removed = this.items.splice(id, 1);
    return {
      message: 'Produto deletado com sucesso',
      data: removed
    };
  }
}

