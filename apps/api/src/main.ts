import 'reflect-metadata'

import { ValidationPipe } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { NestFactory } from '@nestjs/core'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import helmet from 'helmet'

import { AppModule } from './app.module.js'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  const config = app.get(ConfigService)
  const host = config.getOrThrow<string>('HOST')
  const port = config.getOrThrow<number>('PORT')
  const webOrigin = config.getOrThrow<string>('WEB_ORIGIN')

  app.setGlobalPrefix('api')
  app.use(helmet())
  app.enableCors({
    credentials: true,
    origin: webOrigin.split(',').map((origin) => origin.trim()),
  })
  app.useGlobalPipes(
    new ValidationPipe({
      forbidNonWhitelisted: true,
      transform: true,
      whitelist: true,
    }),
  )

  const document = SwaggerModule.createDocument(
    app,
    new DocumentBuilder()
      .setTitle('CourseRank API')
      .setDescription('CourseRank backend API')
      .setVersion('0.1.0')
      .build(),
  )
  SwaggerModule.setup('api/docs', app, document)

  await app.listen(port, host)
}

void bootstrap()
