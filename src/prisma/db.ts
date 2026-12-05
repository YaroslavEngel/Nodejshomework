import { Temporal } from "@js-temporal/polyfill";
import postgres, { type PostgresClient } from "@prisma/orm-postgres/runtime";
import type { Contract } from "./contract.d.js";
import contractJson from "./contract.json" with { type: "json" };

export type Db = PostgresClient<Contract>;

export function createDb(url: string): Db {
	return postgres<Contract>({ contractJson, url });
}

Object.defineProperty(globalThis, "Temporal", {
	value: Temporal,
	writable: true,
	configurable: true,
});
