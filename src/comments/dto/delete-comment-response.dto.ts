export class DeleteCommentResponseDto {
  id!: number;
  deleted!: true;

  static fromId(id: number): DeleteCommentResponseDto {
    return {
      id,
      deleted: true,
    };
  }
}
