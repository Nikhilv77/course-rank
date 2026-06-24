import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'

import { envSchema } from './config/env.schema.js'
import { CoursesModule } from './courses/courses.module.js'
import { HealthModule } from './health/health.module.js'
import { PrismaModule } from './prisma/prisma.module.js'

@Module({
  imports: [
    ConfigModule.forRoot({
      cache: true,
      envFilePath: ['.env.local', '.env'],
      isGlobal: true,
      validate: (config) => envSchema.parse(config),
    }),
    PrismaModule,
    HealthModule,
    CoursesModule,
  ],
})
export class AppModule {}
