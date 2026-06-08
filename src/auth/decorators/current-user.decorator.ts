import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { AuthenticatedUser } from '../strategies/jwt.strategy';

type CurrentUserField = keyof AuthenticatedUser;
type RequestWithUser = {
  user: AuthenticatedUser;
};

export const CurrentUser = createParamDecorator(
  (
    data: CurrentUserField | undefined,
    ctx: ExecutionContext,
  ): AuthenticatedUser | AuthenticatedUser[CurrentUserField] => {
    const request = ctx.switchToHttp().getRequest<RequestWithUser>();
    const currentUser = request.user;

    if (data) {
      return currentUser[data];
    }

    return currentUser;
  },
);
