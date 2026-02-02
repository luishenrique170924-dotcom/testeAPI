import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TestModule } from './test/test.module';
import { CadastroModule } from './cadastro/cadastro.module';


@Module({
  imports: [TestModule, CadastroModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
