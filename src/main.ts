import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'; // 1. 임포트 추가
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 전역 ValidationPipe 적용
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // DTO에 정의되지 않은 속성은 자동 제거
    transform: true, // 요청 데이터를 DTO 타입으로 자동 변환
  }));

  // 2. Swagger 문서 설정 추가
  const config = new DocumentBuilder()
    .setTitle('NestJS TodoList API')
    .setDescription('사지방에서 만든 Supabase 연동 TodoList API 문서')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document); // '/api' 경로로 접속 가능

  await app.listen(3000);
}
bootstrap();