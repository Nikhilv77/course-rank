import { Controller, Get, UseGuards } from '@nestjs/common'

import { AuthService } from './auth.service.js'
import { ClerkAuthGuard } from './clerk-auth.guard.js'
import { CurrentAuth } from './current-auth.decorator.js'
import type { ClerkAuthContext } from './auth.types.js'

@Controller('me')
export class MeController {
  constructor(private readonly authService: AuthService) {}

  @Get()
  @UseGuards(ClerkAuthGuard)
  async getMe(@CurrentAuth() auth: ClerkAuthContext) {
    const user = await this.authService.syncUser(auth.clerkUserId)

    return {
      auth,
      user,
    }
  }
}
