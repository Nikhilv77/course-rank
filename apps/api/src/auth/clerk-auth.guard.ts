import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common'

import { AuthService } from './auth.service.js'
import type { AuthenticatedRequest } from './auth.types.js'

@Injectable()
export class ClerkAuthGuard implements CanActivate {
  constructor(private readonly authService: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>()
    request.auth = await this.authService.verifyAuthorizationHeader(request.headers.authorization)

    return true
  }
}
