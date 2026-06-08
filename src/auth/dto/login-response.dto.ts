class LoginUserResponseDto {
  id!: number;
  email!: string;
  nickname!: string;
}

export class LoginResponseDto {
  accessToken!: string;
  user!: LoginUserResponseDto;
}
