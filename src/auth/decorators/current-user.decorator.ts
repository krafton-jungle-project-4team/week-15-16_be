import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { CurrentUser } from '../strategies/jwt.strategy';

export const CurrentUserInfo = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): CurrentUser => {
    const request = ctx.switchToHttp().getRequest<{ user: CurrentUser }>();

    return request.user;
  },
);
