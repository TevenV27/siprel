import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DatabaseFilter } from './common/database.filter';
import { AppModule } from './app.module';

export async function crearAplicacion() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.useGlobalFilters(new DatabaseFilter());
  app.enableCors({ origin: process.env.FRONTEND_URL ?? 'http://localhost:4200' });
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));
  app.enableShutdownHooks();
  return app;
}
