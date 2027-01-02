import "dotenv/config";
import ms from "ms";

export const PORT = Number(process.env.PORT) || 3000;
export const DB_ADDRESS =
  process.env.DB_ADDRESS || "mongodb://127.0.0.1:27017/weblarek";

const accessTokenSecret = process.env.AUTH_ACCESS_TOKEN_SECRET;
const refreshTokenSecret = process.env.AUTH_REFRESH_TOKEN_SECRET;

if (!accessTokenSecret || !refreshTokenSecret) {
  throw new Error("Не заданы секретные ключи JWT");
}

export const ACCESS_TOKEN_SECRET = accessTokenSecret;
export const REFRESH_TOKEN_SECRET = refreshTokenSecret;

const ACCESS_TOKEN_EXPIRY = process.env.AUTH_ACCESS_TOKEN_EXPIRY || "10m";

const REFRESH_TOKEN_EXPIRY = process.env.AUTH_REFRESH_TOKEN_EXPIRY || "7d";

function parseTokenExpiry(value: string): number {
  if (!/^[1-9]\d*[smhd]$/.test(value)) {
    throw new Error("Некорректный срок жизни токена");
  }

  const duration = ms(value as ms.StringValue);

  if (!Number.isSafeInteger(duration) || duration <= 0) {
    throw new Error("Некорректный срок жизни токена");
  }

  return duration;
}

const ACCESS_TOKEN_EXPIRY_MS = parseTokenExpiry(ACCESS_TOKEN_EXPIRY);

export const REFRESH_TOKEN_EXPIRY_MS = parseTokenExpiry(REFRESH_TOKEN_EXPIRY);

export const ACCESS_TOKEN_EXPIRY_SECONDS = ACCESS_TOKEN_EXPIRY_MS / 1000;

export const REFRESH_TOKEN_EXPIRY_SECONDS = REFRESH_TOKEN_EXPIRY_MS / 1000;
