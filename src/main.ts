import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const port = 4000;

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: false,             // allow unlimited extra fields
      forbidNonWhitelisted: false,
      transform: true,
    }),
  );

  
await app.listen(port);
console.log(`🚀 Server started on: http://localhost:${port}`);

}
bootstrap();
