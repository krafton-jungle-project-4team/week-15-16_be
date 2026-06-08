export class DeletePostResponseDto {
  id!: number;
  deleted!: true;

  static fromId(id: number): DeletePostResponseDto {
    return {
      id,
      deleted: true,
    };
  }
}
