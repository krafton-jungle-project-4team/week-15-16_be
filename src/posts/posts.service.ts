import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UsersService } from '../users/users.service';
import { CreatePostDto } from './dto/create-post.dto';
import { PostResponseDto } from './dto/post-response.dto';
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

    return this.toPostResponse(savedPost, author);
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

    return posts.map((post) => this.toPostResponse(post));
  }

  async findOne(id: number): Promise<PostResponseDto> {
    const post = await this.postsRepository.findOne({
      where: { id },
      relations: {
        author: true,
      },
    });

    if (!post) {
      throw new NotFoundException('게시글을 찾을 수 없습니다.');
    }

    return this.toPostResponse(post);
  }

  private toPostResponse(post: Post, author = post.author): PostResponseDto {
    return {
      id: post.id,
      title: post.title,
      content: post.content,
      author: {
        id: author.id,
        nickname: author.nickname,
      },
      createdAt: post.createdAt,
      updatedAt: post.updatedAt,
    };
  }
}
