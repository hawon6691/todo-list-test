import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

@Injectable()
export class TodosService {
  constructor(private readonly supabaseService: SupabaseService) {}

  // 1. 할 일 생성 (Create)
  async create(createTodoDto: CreateTodoDto) {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('todos')
      .insert([createTodoDto])
      .select() // 방금 생성된 데이터를 다시 반환받기 위해 필수
      .single(); // 배열이 아닌 단일 객체로 반환

    if (error) {
      throw new InternalServerErrorException(error.message);
    }
    return data;
  }

  // 2. 할 일 전체 조회 (Read All)
  async findAll() {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('todos')
      .select('*')
      .order('created_at', { ascending: false }); // 최신순 정렬

    if (error) {
      throw new InternalServerErrorException(error.message);
    }
    return data;
  }

  // 3. 할 일 단건 조회 (Read One)
  async findOne(id: number) {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('todos')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !data) {
      throw new NotFoundException(`ID가 ${id}인 할 일을 찾을 수 없습니다.`);
    }
    return data;
  }

  // 4. 할 일 수정 및 완료 상태 토글 (Update)
  async update(id: number, updateTodoDto: UpdateTodoDto) {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('todos')
      .update(updateTodoDto)
      .eq('id', id)
      .select()
      .single();

    if (error || !data) {
      throw new NotFoundException(
        `수정할 할 일(ID: ${id})을 찾을 수 없거나 오류가 발생했습니다.`,
      );
    }
    return data;
  }

  // 5. 할 일 삭제 (Delete)
  async remove(id: number) {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('todos')
      .delete()
      .eq('id', id)
      .select()
      .single();

    if (error || !data) {
      throw new NotFoundException(
        `삭제할 할 일(ID: ${id})을 찾을 수 없습니다.`,
      );
    }
    return { message: `ID ${id} 할 일이 삭제되었습니다.`, deleted: data };
  }
}