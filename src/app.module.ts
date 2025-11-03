import { Module, OnModuleInit, Logger } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { getDatabaseConfig } from './config/database.config';
import { ParkingModule } from './modules/parking/parking.module';
import { FloorModule } from './modules/floor/floor.module';
import { SlotModule } from './modules/slot/slot.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: getDatabaseConfig,
      inject: [ConfigService],
    }),
    ParkingModule,
    FloorModule,
    SlotModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule implements OnModuleInit {
  private readonly logger = new Logger(AppModule.name);

  constructor(
    private readonly dataSource: DataSource,
    private readonly configService: ConfigService,
  ) {}

  async onModuleInit() {
    if (this.dataSource.isInitialized) {
      const dbConfig = {
        host: this.configService.get('DB_HOST'),
        port: this.configService.get('DB_PORT'),
        database: this.configService.get('DB_DATABASE'),
        schema: this.configService.get('DB_SCHEMA'),
      };

      this.logger.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      this.logger.log('✅ DATABASE CONNECTION ESTABLISHED');
      this.logger.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      this.logger.log(`📍 Host: ${dbConfig.host}:${dbConfig.port}`);
      this.logger.log(`🗄️  Database: ${dbConfig.database}`);
      this.logger.log(`📋 Schema: ${dbConfig.schema}`);
      this.logger.log(`🔗 Status: Connected & Ready`);
      this.logger.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    }
  }
}
