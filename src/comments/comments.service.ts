import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PostsService } from '../posts/posts.service';
import { UsersService } from '../users/users.service';
import { CommentResponseDto } from './dto/comment-response.dto';
import { CreateCommentDto } from './dto/create-comment.dto';
import { DeleteCommentResponseDto } from './dto/delete-comment-response.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { Comment } from './entities/comment.entity';

@Injectable()
export class CommentsService {
  constructor(
    @InjectRepository(Comment)
    private readonly commentsRepository: Repository<Comment>,
    private readonly postsService: PostsService,
    private readonly usersService: UsersService,
  ) {}

  async create(
    postId: number,
    authorId: number,
    createCommentDto: CreateCommentDto,
  ): Promise<CommentResponseDto> {
    const [post, author] = await Promise.all([
      this.postsService.findPostEntityById(postId),
      this.usersService.findById(authorId),
    ]);

    if (!author) {
      throw new NotFoundException('댓글 작성자를 찾을 수 없습니다.');
    }

    const comment = this.commentsRepository.create({
      content: createCommentDto.content,
      post,
      author,
    });
    const savedComment = await this.commentsRepository.save(comment);

    return CommentResponseDto.fromEntity(savedComment);
  }

  async findAllByPostId(postId: number): Promise<CommentResponseDto[]> {
    await this.postsService.findPostEntityById(postId);

    const comments = await this.commentsRepository.find({
      where: {
        post: {
          id: postId,
        },
      },
      relations: {
        author: true,
        post: true,
      },
      order: {
        createdAt: 'ASC',
      },
    });

    return comments.map((comment) => CommentResponseDto.fromEntity(comment));
  }

  async update(
    id: number,
    authorId: number,
    updateCommentDto: UpdateCommentDto,
  ): Promise<CommentResponseDto> {
    const comment = await this.findCommentEntityById(id);

    this.assertAuthor(comment, authorId);

    comment.content = updateCommentDto.content;

    const updatedComment = await this.commentsRepository.save(comment);

    return CommentResponseDto.fromEntity(updatedComment);
  }

  async remove(
    id: number,
    authorId: number,
  ): Promise<DeleteCommentResponseDto> {
    const comment = await this.findCommentEntityById(id);

    this.assertAuthor(comment, authorId);

    await this.commentsRepository.remove(comment);

    return DeleteCommentResponseDto.fromId(id);
  }

  private async findCommentEntityById(id: number): Promise<Comment> {
    const comment = await this.commentsRepository.findOne({
      where: { id },
      relations: {
        author: true,
        post: true,
      },
    });

    if (!comment) {
      throw new NotFoundException('댓글을 찾을 수 없습니다.');
    }

    return comment;
  }

  private assertAuthor(comment: Comment, authorId: number): void {
    if (comment.author.id !== authorId) {
      throw new ForbiddenException('댓글 작성자만 요청할 수 있습니다.');
    }
  }
}
