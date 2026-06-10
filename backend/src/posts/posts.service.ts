import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Comment } from '../comments/entities/comment.entity';
import { TagsService } from '../tags/tags.service';
import { UsersService } from '../users/users.service';
import { CreatePostDto } from './dto/create-post.dto';
import { DeletePostResponseDto } from './dto/delete-post-response.dto';
import { FindPostsQueryDto, PostSearchBy } from './dto/find-posts-query.dto';
import { PaginatedPostResponseDto } from './dto/paginated-post-response.dto';
import { PostResponseDto } from './dto/post-response.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PostTag } from './entities/post-tag.entity';
import { Post } from './entities/post.entity';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private readonly postsRepository: Repository<Post>,
    @InjectRepository(PostTag)
    private readonly postTagsRepository: Repository<PostTag>,
    @InjectRepository(Comment)
    private readonly commentsRepository: Repository<Comment>,
    private readonly usersService: UsersService,
    private readonly tagsService: TagsService,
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
    const postWithTags = await this.replacePostTags(
      savedPost,
      createPostDto.tagNames,
    );

    return PostResponseDto.fromEntity(postWithTags, author);
  }

  async findAll(query: FindPostsQueryDto): Promise<PaginatedPostResponseDto> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const searchBy = query.searchBy ?? PostSearchBy.ALL;
    // 응답에는 전체 태그 목록이 필요하므로 조회용 join은 left join으로 유지한다.
    const queryBuilder = this.postsRepository
      .createQueryBuilder('post')
      .leftJoinAndSelect('post.author', 'author')
      .leftJoinAndSelect('post.postTags', 'postTag')
      .leftJoinAndSelect('postTag.tag', 'tag')
      .orderBy('post.createdAt', 'DESC');

    if (query.tag) {
      // 특정 태그가 달린 게시글만 고르기 위한 필터용 join이다.
      queryBuilder
        .innerJoin('post.postTags', 'filterPostTag')
        .innerJoin('filterPostTag.tag', 'filterTag')
        .andWhere('filterTag.name = :tagName', {
          tagName: this.tagsService.normalizeName(query.tag),
        });
    }

    if (query.search?.trim()) {
      // pg_trgm GIN index가 title/content ILIKE '%keyword%' 검색을 보조한다.
      const searchPattern = `%${query.search.trim()}%`;

      if (searchBy === PostSearchBy.TITLE) {
        queryBuilder.andWhere('post.title ILIKE :searchPattern', {
          searchPattern,
        });
      }

      if (searchBy === PostSearchBy.CONTENT) {
        queryBuilder.andWhere('post.content ILIKE :searchPattern', {
          searchPattern,
        });
      }

      if (searchBy === PostSearchBy.ALL) {
        queryBuilder.andWhere(
          '(post.title ILIKE :searchPattern OR post.content ILIKE :searchPattern)',
          { searchPattern },
        );
      }
    }

    const [posts, totalItems] = await queryBuilder
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();
    await this.assignCommentCounts(posts);

    return PaginatedPostResponseDto.of(
      posts.map((post) => PostResponseDto.fromEntity(post)),
      page,
      limit,
      totalItems,
    );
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
    const postWithTags =
      updatePostDto.tagNames !== undefined
        ? await this.replacePostTags(updatedPost, updatePostDto.tagNames)
        : updatedPost;

    return PostResponseDto.fromEntity(postWithTags);
  }

  async remove(id: number, authorId: number): Promise<DeletePostResponseDto> {
    const post = await this.findPostEntityById(id);

    this.assertAuthor(post, authorId);

    await this.postsRepository.remove(post);

    return DeletePostResponseDto.fromId(id);
  }

  async findPostEntityById(id: number): Promise<Post> {
    const post = await this.postsRepository
      .createQueryBuilder('post')
      .leftJoinAndSelect('post.author', 'author')
      .leftJoinAndSelect('post.postTags', 'postTag')
      .leftJoinAndSelect('postTag.tag', 'tag')
      .where('post.id = :id', { id })
      .getOne();

    if (!post) {
      throw new NotFoundException('게시글을 찾을 수 없습니다.');
    }

    post.commentCount = await this.countCommentsByPostId(id);

    return post;
  }

  private async replacePostTags(
    post: Post,
    tagNames?: string[],
  ): Promise<Post> {
    const tags = await this.tagsService.findOrCreateByNames(tagNames ?? []);

    await this.postTagsRepository
      .createQueryBuilder()
      .delete()
      .where('post_id = :postId', { postId: post.id })
      .execute();

    if (tags.length > 0) {
      const postTags = tags.map((tag) =>
        this.postTagsRepository.create({ post, tag }),
      );

      await this.postTagsRepository.save(postTags);
    }

    return this.findPostEntityById(post.id);
  }

  private assertAuthor(post: Post, authorId: number): void {
    if (post.author.id !== authorId) {
      throw new ForbiddenException('게시글 작성자만 요청할 수 있습니다.');
    }
  }

  private async assignCommentCounts(posts: Post[]): Promise<void> {
    const postIds = posts.map((post) => post.id);

    if (postIds.length === 0) {
      return;
    }

    const countMap = await this.getCommentCountMap(postIds);

    posts.forEach((post) => {
      post.commentCount = countMap.get(post.id) ?? 0;
    });
  }

  private async getCommentCountMap(
    postIds: number[],
  ): Promise<Map<number, number>> {
    const rows = await this.commentsRepository
      .createQueryBuilder('comment')
      .select('comment.post_id', 'postId')
      .addSelect('COUNT(comment.id)', 'commentCount')
      .where('comment.post_id IN (:...postIds)', { postIds })
      .groupBy('comment.post_id')
      .getRawMany<{ postId: string; commentCount: string }>();

    return new Map(
      rows.map((row) => [Number(row.postId), Number(row.commentCount)]),
    );
  }

  private async countCommentsByPostId(postId: number): Promise<number> {
    return this.commentsRepository
      .createQueryBuilder('comment')
      .where('comment.post_id = :postId', { postId })
      .getCount();
  }
}
