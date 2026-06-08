import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UsersService } from '../users/users.service';
import { CreatePostDto } from './dto/create-post.dto';
import { DeletePostResponseDto } from './dto/delete-post-response.dto';
import { PostResponseDto } from './dto/post-response.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { Post } from './entities/post.entity';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private readonly postsRepository: Repository<Post>,
    private readonly usersService: UsersService,
  ) {}

  async create(
    authorId: number,
    createPostDto: CreatePostDto,
  ): Promise<PostResponseDto> {
    const author = await this.usersService.findById(authorId);

    if (!author) {
      throw new NotFoundException('작성자를 찾을 수 없습니다.');
    }

    const post = this.postsRepository.create({
      title: createPostDto.title,
      content: createPostDto.content,
      author,
    });
    const savedPost = await this.postsRepository.save(post);

    return PostResponseDto.fromEntity(savedPost, author);
  }

  async findAll(): Promise<PostResponseDto[]> {
    const posts = await this.postsRepository.find({
      relations: {
        author: true,
      },
      order: {
        createdAt: 'DESC',
      },
    });

    return posts.map((post) => PostResponseDto.fromEntity(post));
  }

  async findOne(id: number): Promise<PostResponseDto> {
    const post = await this.findPostEntityById(id);

    return PostResponseDto.fromEntity(post);
  }

  async update(
    id: number,
    authorId: number,
    updatePostDto: UpdatePostDto,
  ): Promise<PostResponseDto> {
    const post = await this.findPostEntityById(id);

    this.assertAuthor(post, authorId);

    if (updatePostDto.title !== undefined) {
      post.title = updatePostDto.title;
    }

    if (updatePostDto.content !== undefined) {
      post.content = updatePostDto.content;
    }

    const updatedPost = await this.postsRepository.save(post);

    return PostResponseDto.fromEntity(updatedPost);
  }

  async remove(
    id: number,
    authorId: number,
  ): Promise<DeletePostResponseDto> {
    const post = await this.findPostEntityById(id);

    this.assertAuthor(post, authorId);

    await this.postsRepository.remove(post);

    return DeletePostResponseDto.fromId(id);
  }

  private async findPostEntityById(id: number): Promise<Post> {
    const post = await this.postsRepository.findOne({
      where: { id },
      relations: {
        author: true,
      },
    });

    if (!post) {
      throw new NotFoundException('게시글을 찾을 수 없습니다.');
    }

    return post;
  }

  private assertAuthor(post: Post, authorId: number): void {
    if (post.author.id !== authorId) {
      throw new ForbiddenException('게시글 작성자만 요청할 수 있습니다.');
    }

  }
}
