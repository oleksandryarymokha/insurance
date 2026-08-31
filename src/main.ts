import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // настройка свагера
  const config = new DocumentBuilder()
    .setTitle('Insurance API')
    .setDescription('Backend for insurance company')
    .setVersion('1.0')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger', app, documentFactory);
  // конец настройки свагера

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
