import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import fetch from 'node-fetch'; // 추가

@Injectable()
export class SupabaseService {
  private supabase: SupabaseClient;

  constructor(private configService: ConfigService) {
    this.supabase = createClient(
      this.configService.get<string>('SUPABASE_URL')!,
      this.configService.get<string>('SUPABASE_KEY')!,
      {
        global: {
          fetch: fetch as any, // StackBlitz 기본 fetch 대신 node-fetch 사용
        },
      },
    );
  }

  getClient(): SupabaseClient {
    return this.supabase;
  }
}