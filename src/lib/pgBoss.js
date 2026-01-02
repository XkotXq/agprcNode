import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
 const { PgBoss } = require('pg-boss');

import "dotenv/config";

export const boss = new PgBoss(process.env.DATABASE_URL);
