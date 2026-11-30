import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST', 'localhost'),
        port: configService.get<number>('DB_PORT', 5432),
        username: configService.get<string>('DB_USERNAME', 'postgres'),
        password: configService.get<string>('DB_PASSWORD', 'postgres'),
        database: configService.get<string>('DB_NAME', 'restaurant_billing'),
        entities: [__dirname + '/../**/*.entity{.ts,.js}'],
        migrations: [__dirname + '/../migrations/*{.ts,.js}'],
        synchronize: false,
        // Logging every SQL query to stdout slows down production noticeably.
        logging: configService.get<string>('DB_LOGGING') === 'true' ? true : ['error'],
        // Fail fast instead of hanging if the DB is unreachable, and keep
        // pooled connections alive so requests don't pay for a new TCP+SSL handshake.
        extra: {
          max: configService.get<number>('DB_POOL_MAX', 10),
          connectionTimeoutMillis: 10000,
          idleTimeoutMillis: 30000,
          keepAlive: true,
        },
        ssl: configService.get<string>('DB_SSL') === 'true' ? { rejectUnauthorized: false } : false,
      }),
    }),
  ],
})
export class DatabaseModule {}
