import type { User } from '../../users/entities/user.entity';

export class SignUpResponseDto {
  id!: number;
  email!: string;
  nickname!: string;
  createdAt!: Date;

  static fromEntity(user: User): SignUpResponseDto {
    return {
      id: user.id,
      email: user.email,
      nickname: user.nickname,
      createdAt: user.createdAt,
    };
  }
}
