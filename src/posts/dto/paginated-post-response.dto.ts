import { PostResponseDto } from './post-response.dto';

class PageMetaResponseDto {
  page!: number;
  limit!: number;
  totalItems!: number;
  totalPages!: number;
  hasNextPage!: boolean;
  hasPreviousPage!: boolean;

  static of(
    page: number,
    limit: number,
    totalItems: number,
  ): PageMetaResponseDto {
    const totalPages = Math.ceil(totalItems / limit);

    return {
      page,
      limit,
      totalItems,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    };
  }
}

export class PaginatedPostResponseDto {
  items!: PostResponseDto[];
  meta!: PageMetaResponseDto;

  static of(
    items: PostResponseDto[],
    page: number,
    limit: number,
    totalItems: number,
  ): PaginatedPostResponseDto {
    return {
      items,
      meta: PageMetaResponseDto.of(page, limit, totalItems),
    };
  }
}
