class PostAuthorResponseDto {
  id!: number;
  nickname!: string;
}

export class PostResponseDto {
  id!: number;
  title!: string;
  content!: string;
  author!: PostAuthorResponseDto;
  createdAt!: Date;
  updatedAt!: Date;
}
