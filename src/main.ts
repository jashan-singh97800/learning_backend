import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import cookieParser from 'cookie-parser';
import compression from 'compression';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Gzip JSON responses (sales reports with items can be large)
  app.use(compression());
  app.use(cookieParser());

  const corsOrigins = process.env.CORS_ORIGIN
    ? process.env.CORS_ORIGIN.split(',').map((o) => o.trim())
    : ['http://localhost:5173', 'http://localhost:3001'];

  app.enableCors({
    origin: corsOrigins,
    credentials: true,
    // Cache CORS preflight responses for 24h so the browser doesn't send
    // an extra OPTIONS round trip before every API call.
    maxAge: 86400,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: false,
    }),
  );

  app.setGlobalPrefix('api');
  app.enableShutdownHooks();

  const port = process.env.PORT || 3000;
  await app.listen(port, '0.0.0.0');
  console.log(`🚀 Restaurant Billing API running on: http://localhost:${port}/api`);
}
bootstrap();
// add comment in main file
// add docker details in github actions
// re check the docker file and add the missing comma in the copy command