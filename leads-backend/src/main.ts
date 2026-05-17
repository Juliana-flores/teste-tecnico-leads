import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable global validation pipe using class-validator
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  
  // Enable CORS for frontend requests
  app.enableCors();
  
  // Set global API prefix
  app.setGlobalPrefix('api');

  // Configure Swagger API documentation
  const config = new DocumentBuilder()
    .setTitle('Lead API Docs')
    .setDescription('Documentação interativa das APIs de busca e enriquecimento de leads via CNPJ')
    .setVersion('1.0')
    .addTag('leads', 'Endpoints de validação, consulta e cálculo de prioridade')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);
  
  const port = process.env.PORT ?? 3001;
  await app.listen(port);
  console.log(`CNPJ & Leads Backend listening on http://localhost:${port}/api`);
  console.log(`Swagger Interactive UI available on http://localhost:${port}/api/docs`);
}
bootstrap();

