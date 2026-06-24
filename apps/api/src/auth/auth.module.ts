import { Module } from '@nestjs/common'

import { AuthService } from './auth.service.js'
import { ClerkAuthGuard } from './clerk-auth.guard.js'
import { MeController } from './me.controller.js'

@Module({
  controllers: [MeController],
  exports: [AuthService, ClerkAuthGuard],
  providers: [AuthService, ClerkAuthGuard],
})
export class AuthModule {}
