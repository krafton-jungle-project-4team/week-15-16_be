import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Comment } from '../comments/entities/comment.entity';
import { TagsModule } from '../tags/tags.module';
import { UsersModule } from '../users/users.module';
import { PostTag } from './entities/post-tag.entity';
import { Post } from './entities/post.entity';
import { PostsController } from './posts.controller';
import { PostsSearchIndexService } from './posts-search-index.service';
import { PostsService } from './posts.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Post, PostTag, Comment]),
    UsersModule,
    TagsModule,
  ],
  controllers: [PostsController],
  providers: [PostsService, PostsSearchIndexService],
  exports: [PostsService],
})
export class PostsModule {}
