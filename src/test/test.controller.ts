import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { TestService } from './test.service';

@Controller('test')
export class TestController {
  constructor(private readonly testService: TestService) {}

  // GET
  @Get()
  getAll() {
    return this.testService.findAll();
  }

  // POST
  @Post()
  create(@Body() body: any) {
    return this.testService.create(body);
  }

  // PUT
  @Put(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.testService.update(Number(id), body);
  }

  // DELETE
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.testService.remove(Number(id));
  }
}

