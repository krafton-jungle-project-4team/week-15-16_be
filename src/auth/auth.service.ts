import { ConflictException, Injectable } from '@nestjs/common';
import * as argon2 from 'argon2';
import { UsersService } from '../users/users.service';
import { SignUpDto } from './dto/sign-up.dto';
import { SignUpResponseDto } from './dto/sign-up-response.dto';

@Injectable()
export class AuthService {
  constructor(private readonly usersService: UsersService) {}

  async signUp(signUpDto: SignUpDto): Promise<SignUpResponseDto> {
    const { email, nickname, password } = signUpDto;
    const existingEmailUser = await this.usersService.findByEmail(email);

    if (existingEmailUser) {
      throw new ConflictException('이미 사용 중인 이메일입니다.');
    }

    const existingNicknameUser = await this.usersService.findByNickname(
      nickname,
    );

    if (existingNicknameUser) {
      throw new ConflictException('이미 사용 중인 닉네임입니다.');
    }

    const passwordHash = await argon2.hash(password);
    const user = await this.usersService.create({
      email,
      nickname,
      passwordHash,
    });

    return {
      id: user.id,
      email: user.email,
      nickname: user.nickname,
      createdAt: user.createdAt,
    };
  }
}
