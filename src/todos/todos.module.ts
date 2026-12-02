import { Module } from '@nestjs/common';
import { TodosService } from './todos.service';
import { TodosController } from './todos.controller';
import { SupabaseModule } from '../supabase/supabase.module'; // 추가

@Module({
  imports: [SupabaseModule], // 여기에 추가!
  controllers: [TodosController],
  providers: [TodosService],
})
export class TodosModule {}