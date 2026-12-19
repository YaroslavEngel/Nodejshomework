import argon2 from "argon2";

export interface PasswordHasher {
	hash(password: string): Promise<string>;
	verify(hash: string, password: string): Promise<boolean>;
}

export function createPasswordHasher(pepper?: string): PasswordHasher {
	const secret = pepper ? Buffer.from(pepper) : undefined;

	return {
		hash: (password) => argon2.hash(password, secret ? { secret } : undefined),
		verify: (hash, password) =>
			argon2.verify(hash, password, secret ? { secret } : undefined),
	};
}
