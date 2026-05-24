import { Injectable, NestMiddleware, ForbiddenException } from '@nestjs/common';

@Injectable()
export class AdminMiddleware implements NestMiddleware {
  use(req: any, res: any, next: () => void) {
    if (req.user.role !== 'admin') {
      throw new ForbiddenException('Admins only');
    }

    next();
  }
}
