import { createClerkClient, verifyToken } from '@clerk/backend'
import { Injectable, UnauthorizedException } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'

import { PrismaService } from '../prisma/prisma.service.js'
import type { ClerkAuthContext } from './auth.types.js'

@Injectable()
export class AuthService {
  constructor(
    private readonly config: ConfigService,
    private readonly prisma: PrismaService,
  ) {}

  async verifyAuthorizationHeader(header: string | string[] | undefined): Promise<ClerkAuthContext> {
    const token = this.extractBearerToken(header)
    const secretKey = this.config.get<string>('CLERK_SECRET_KEY')

    if (!secretKey) {
      throw new UnauthorizedException('CLERK_SECRET_KEY is not configured.')
    }

    try {
      const payload = await verifyToken(token, { secretKey })
      const clerkUserId = typeof payload.sub === 'string' ? payload.sub : undefined
      const sessionId = typeof payload.sid === 'string' ? payload.sid : undefined

      if (!clerkUserId) {
        throw new UnauthorizedException('Token did not include a Clerk user id.')
      }

      return { clerkUserId, sessionId }
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error
      }

      throw new UnauthorizedException('Invalid or expired authentication token.')
    }
  }

  async syncUser(clerkUserId: string) {
    const secretKey = this.config.get<string>('CLERK_SECRET_KEY')

    if (!secretKey) {
      throw new UnauthorizedException('CLERK_SECRET_KEY is not configured.')
    }

    const clerk = createClerkClient({ secretKey })
    const clerkUser = await clerk.users.getUser(clerkUserId)
    const primaryEmail = clerkUser.emailAddresses.find(
      (email) => email.id === clerkUser.primaryEmailAddressId,
    )

    return this.prisma.user.upsert({
      where: { clerkUserId },
      create: {
        clerkUserId,
        email: primaryEmail?.emailAddress,
        firstName: clerkUser.firstName,
        lastName: clerkUser.lastName,
        imageUrl: clerkUser.imageUrl,
      },
      update: {
        email: primaryEmail?.emailAddress,
        firstName: clerkUser.firstName,
        lastName: clerkUser.lastName,
        imageUrl: clerkUser.imageUrl,
      },
      select: {
        id: true,
        clerkUserId: true,
        email: true,
        firstName: true,
        lastName: true,
        imageUrl: true,
        createdAt: true,
        updatedAt: true,
      },
    })
  }

  private extractBearerToken(header: string | string[] | undefined): string {
    const value = Array.isArray(header) ? header[0] : header

    if (!value) {
      throw new UnauthorizedException('Missing Authorization header.')
    }

    const [scheme, token] = value.split(' ')

    if (scheme !== 'Bearer' || !token) {
      throw new UnauthorizedException('Authorization header must use Bearer token.')
    }

    return token
  }
}
