import type { User } from '../../users/entities/user.entity';
import type { Comment } from '../entities/comment.entity';

class CommentAuthorResponseDto {
  id!: number;
  nickname!: string;

  static fromEntity(author: User): CommentAuthorResponseDto {
    return {
      id: author.id,
      nickname: author.nickname,
    };
  }
}

export class CommentResponseDto {
  id!: number;
  content!: string;
  author!: CommentAuthorResponseDto;
  postId!: number;
  createdAt!: Date;
  updatedAt!: Date;

  static fromEntity(comment: Comment): CommentResponseDto {
    return {
      id: comment.id,
      content: comment.content,
      author: CommentAuthorResponseDto.fromEntity(comment.author),
      postId: comment.post.id,
      createdAt: comment.createdAt,
      updatedAt: comment.updatedAt,
    };
  }
}
