import type { AuthenticatedUser } from '../strategies/jwt.strategy';

export class MeResponseDto {
  id!: number;
  email!: string;
  nickname!: string;

  static fromCurrentUser(currentUser: AuthenticatedUser): MeResponseDto {
    return {
      id: currentUser.id,
      email: currentUser.email,
      nickname: currentUser.nickname,
    };
  }
}
