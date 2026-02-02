import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { CadastroService } from './cadastro.service';

@Controller('cadastro')
export class CadastroController {
  constructor(private readonly cadastroService: CadastroService) {}


  @Get()
  listar() {
    return this.cadastroService.listar();
  }


  @Post()
  cadastrar(@Body() body: any) {
    return this.cadastroService.cadastrar(body);
  }


  @Put(':id')
  atualizar(@Param('id') id: string, @Body() body: any) {
    return this.cadastroService.atualizar(Number(id), body);
  }


  @Delete(':id')
  remover(@Param('id') id: string) {
    return this.cadastroService.remover(Number(id));
  }
}

