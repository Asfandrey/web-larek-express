import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import {
  ACCESS_TOKEN_SECRET,
  ACCESS_TOKEN_EXPIRY_SECONDS,
  REFRESH_TOKEN_SECRET,
  REFRESH_TOKEN_EXPIRY_SECONDS,
} from "../config";
import { randomUUID } from "node:crypto";
import { UnauthorizedError } from "../errors/UnauthorizedError";

export function generateAccessToken(userId: string): string {
  return generateToken(
    userId,
    ACCESS_TOKEN_SECRET,
    ACCESS_TOKEN_EXPIRY_SECONDS,
  );
}

export function generateRefreshToken(userId: string): string {
  return generateToken(
    userId,
    REFRESH_TOKEN_SECRET,
    REFRESH_TOKEN_EXPIRY_SECONDS,
  );
}

function generateToken(
  userId: string,
  secret: string,
  expiresIn: number,
): string {
  const payload = {
    _id: userId,
  };
  const token = jwt.sign(payload, secret, {
    expiresIn,
    jwtid: randomUUID(),
    algorithm: "HS256",
  });

  return token;
}

function verifyToken(token: string, secret: string): string {
  let payload: string | jwt.JwtPayload;
  try {
    payload = jwt.verify(token, secret, { algorithms: ["HS256"] });
  } catch (_err) {
    throw new UnauthorizedError("Некорректный токен");
  }
  if (
    typeof payload === "string" ||
    typeof payload._id !== "string" ||
    !mongoose.isObjectIdOrHexString(payload._id)
  ) {
    throw new UnauthorizedError("Некорректный токен");
  }
  return payload._id;
}

export function verifyAccessToken(accessToken: string): string {
  return verifyToken(accessToken, ACCESS_TOKEN_SECRET);
}

export function verifyRefreshToken(refreshToken: string): string {
  return verifyToken(refreshToken, REFRESH_TOKEN_SECRET);
}
