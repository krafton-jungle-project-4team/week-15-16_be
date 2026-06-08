import type { User } from '../../users/entities/user.entity';

class LoginUserResponseDto {
  id!: number;
  email!: string;
  nickname!: string;

  static fromEntity(user: User): LoginUserResponseDto {
    return {
      id: user.id,
      email: user.email,
      nickname: user.nickname,
    };
  }
}

export class LoginResponseDto {
  accessToken!: string;
  user!: LoginUserResponseDto;

  static fromEntity(user: User, accessToken: string): LoginResponseDto {
    return {
      accessToken,
      user: LoginUserResponseDto.fromEntity(user),
    };
  }
}
