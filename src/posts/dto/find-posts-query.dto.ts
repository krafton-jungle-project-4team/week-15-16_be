import { Type } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

export enum PostSearchBy {
  TITLE = 'title',
  CONTENT = 'content',
  ALL = 'all',
}

export class FindPostsQueryDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(50)
  limit?: number;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  search?: string;

  @IsOptional()
  @IsEnum(PostSearchBy)
  searchBy?: PostSearchBy;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  tag?: string;
}
