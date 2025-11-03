import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Configuración de CORS
  app.enableCors({
    origin: '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  // Validación global con class-validator
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  const port = process.env.PORT || 3000;
  await app.listen(port);

  console.log(`
╔═══════════════════════════════════════════════════════════════╗
║          🅿️  PARKING MANAGEMENT SERVICE STARTED              ║
╚═══════════════════════════════════════════════════════════════╝

  🚀 Server running at:     http://localhost:${port}
  📚 API Version:           ${process.env.API_VERSION || 'v2'}
  🏗️  Environment:          ${process.env.NODE_ENV || 'development'}
  
  🗄️  Database Config:
     ├─ Host:               ${process.env.DB_HOST || 'localhost'}:${process.env.DB_PORT || '5432'}
     ├─ Database:           ${process.env.DB_DATABASE || 'parking_management'}
     ├─ Schema:             ${process.env.DB_SCHEMA || 'assigned_slots'}
     └─ Logging:            ${process.env.DB_LOGGING === 'true' ? 'ENABLED ✅' : 'DISABLED ❌'}
  
  📋 Available Endpoints:
     ├─ GET    /api/v2/parking-management/all
     ├─ POST   /api/v2/parking-management
     ├─ GET    /api/v2/slots-assigned/all
     └─ More endpoints in documentation...

  ⚡ Ready to accept connections!
  📝 All database queries will be logged below...

═══════════════════════════════════════════════════════════════════
  `);
}

bootstrap();
