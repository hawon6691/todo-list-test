import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateTodoDto {
  @ApiProperty({ example: '연등 시간에 코딩하기', description: '할 일 제목' })
  @IsString()
  @IsNotEmpty()
  title!: string; // 여기에 ! 추가

  @ApiPropertyOptional({ example: 'Swagger 연동 완료하기', description: '상세 내용' })
  @IsString()
  @IsOptional()
  description?: string;
}