import type { User } from '../../users/entities/user.entity';
import type { Post } from '../entities/post.entity';

class PostAuthorResponseDto {
  id!: number;
  nickname!: string;

  static fromEntity(author: User): PostAuthorResponseDto {
    return {
      id: author.id,
      nickname: author.nickname,
    };
  }
}

export class PostResponseDto {
  id!: number;
  title!: string;
  content!: string;
  author!: PostAuthorResponseDto;
  createdAt!: Date;
  updatedAt!: Date;

  static fromEntity(post: Post, author = post.author): PostResponseDto {
    return {
      id: post.id,
      title: post.title,
      content: post.content,
      author: PostAuthorResponseDto.fromEntity(author),
      createdAt: post.createdAt,
      updatedAt: post.updatedAt,
    };
  }
}
