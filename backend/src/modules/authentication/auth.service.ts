import { Prisma } from '@prisma/client'
import * as bcrypt from 'bcrypt'
import { StatusCodes } from 'http-status-codes'
import jwt from 'jsonwebtoken'
import { client } from '../../db/prisma'
import { RequestError } from '../../utils/errors'
import {
  JWT_ALG,
  JWT_ISSUER,
  JWT_REFRESH_TOKEN_EXPIRES_IN,
  JWT_REFRESH_TOKEN_PUBLIC_KEY,
  JwtRefreshTokenPayload,
} from '../../utils/jwt'
import userService from '../users/user.service'
import { authUtils } from './auth.utils'

const login = async (email: string, password: string) => {
  const user = await userService.get({ email })

  if (!user) {
    throw new RequestError(StatusCodes.NOT_FOUND, 'Invalid credentials')
  }

  if (!user.isEmailConfirmed) {
    throw new RequestError(StatusCodes.UNAUTHORIZED, 'Email not confirmed')
  }

  const passwordIsCorrect = await bcrypt.compare(password, user.password)

  if (!passwordIsCorrect) {
    throw new RequestError(StatusCodes.UNAUTHORIZED, 'Invalid credentials')
  }

  const refreshToken = await client.refreshToken.create({
    data: {
      expiresAt: new Date(Date.now() + JWT_REFRESH_TOKEN_EXPIRES_IN),
      userId: user.id,
    },
    select: {
      token: true,
    },
  })

  if (!refreshToken) {
    throw new RequestError(
      StatusCodes.INTERNAL_SERVER_ERROR,
      'Failed to create refresh'
    )
  }

  const refreshTokenJwt = authUtils.createRefreshToken({
    refreshTokenId: refreshToken.token,
    userId: user.id,
    privilege: user.privilege,
  })

  const accessTokenJwt = authUtils.createAccessToken({
    userId: user.id,
    privilege: user.privilege,
  })

  return {
    refreshToken: refreshTokenJwt,
    accessToken: accessTokenJwt,
  }
}

const refreshAccessToken = async (refreshToken: string) => {
  const payload = jwt.verify(refreshToken, JWT_REFRESH_TOKEN_PUBLIC_KEY, {
    algorithms: [JWT_ALG],
    issuer: JWT_ISSUER,
  }) as JwtRefreshTokenPayload

  const refreshTokenExists = await client.refreshToken.findFirst({
    where: {
      token: payload.refreshTokenId,
      userId: payload.userId,
    },
    select: {
      token: true,
    },
  })

  if (!refreshTokenExists) {
    throw new RequestError(StatusCodes.NOT_FOUND, 'Invalid refresh token')
  }

  const token = authUtils.createAccessToken({
    userId: payload.userId,
    privilege: payload.privilege,
  })

  return token
}

const logout = async (tokenWhereInput: Prisma.RefreshTokenWhereUniqueInput) => {
  await client.refreshToken.delete({
    where: tokenWhereInput,
  })
}

export const authService = {
  login,
  refreshAccessToken,
  logout,
}
