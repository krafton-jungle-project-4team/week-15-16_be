import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class PostsSearchIndexService implements OnApplicationBootstrap {
  constructor(private readonly dataSource: DataSource) {}

  async onApplicationBootstrap() {
    // synchronize는 extension/index를 안정적으로 관리하지 못해서 앱 시작 시 검색 인덱스를 보장한다.
    await this.dataSource.query('CREATE EXTENSION IF NOT EXISTS pg_trgm');
    await this.dataSource.query(`
      CREATE INDEX IF NOT EXISTS posts_title_trgm_idx
      ON posts
      USING GIN (title gin_trgm_ops)
    `);
    await this.dataSource.query(`
      CREATE INDEX IF NOT EXISTS posts_content_trgm_idx
      ON posts
      USING GIN (content gin_trgm_ops)
    `);
  }
}
