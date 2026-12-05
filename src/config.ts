import "dotenv/config";

function requireEnv(name: string): string {
	const value = process.env[name];

	if (!value) {
		throw new Error(`${name} is not set in .env`);
	}

	return value;
}

const ONE_HOUR_MS = 60 * 60 * 1000;
const SEVEN_DAYS_MS = 7 * 24 * ONE_HOUR_MS;

export const config = {
	port: Number(process.env.PORT) || 3000,
	isProduction: process.env.NODE_ENV === "production",
	databaseUrl: requireEnv("DATABASE_URL"),
	corsOrigin: process.env.CORS_ORIGIN ?? "http://localhost:5173",
	passwordPepper: process.env.PASSWORD_PEPPER || undefined,
	jwt: {
		secret: requireEnv("JWT_SECRET"),
		accessTtlMs: ONE_HOUR_MS,
		refreshTtlMs: SEVEN_DAYS_MS,
	},
};

export type Config = typeof config;
