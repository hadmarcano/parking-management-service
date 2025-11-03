import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { DataSource, DataSourceOptions } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { ParkingMapEntity } from '../modules/parking/domain/entities/parking-map.entity';
import { FloorEntity } from '../modules/floor/domain/entities/floor.entity';
import { SlotEntity } from '../modules/slot/domain/entities/slot.entity';

export const getDatabaseConfig = (
  configService: ConfigService,
): TypeOrmModuleOptions => ({
  type: 'postgres',
  host: configService.get<string>('DB_HOST', 'localhost'),
  port: configService.get<number>('DB_PORT', 5432),
  username: configService.get<string>('DB_USERNAME', 'postgres'),
  password: configService.get<string>('DB_PASSWORD', 'postgres'),
  database: configService.get<string>('DB_DATABASE', 'parking_management'),
  schema: configService.get<string>('DB_SCHEMA', 'assigned_slots'),
  entities: [ParkingMapEntity, FloorEntity, SlotEntity],
  synchronize: configService.get<boolean>('DB_SYNCHRONIZE', true),
  // logging: configService.get<boolean>('DB_LOGGING', true) 
  //   ? ['query', 'error', 'schema', 'warn', 'info', 'log']
  //   : false,
  // logger: 'advanced-console',
  migrations: [__dirname + '/../migrations/**/*{.ts,.js}'],
  migrationsTableName: 'migrations',
  migrationsRun: false,
});

// Para TypeORM CLI
export const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_DATABASE || 'parking_management',
  schema: process.env.DB_SCHEMA || 'assigned_slots',
  entities: [ParkingMapEntity, FloorEntity, SlotEntity],
  migrations: [__dirname + '/../migrations/**/*{.ts,.js}'],
  synchronize: false,
  logging: true,
};

const dataSource = new DataSource(dataSourceOptions);
export default dataSource;
