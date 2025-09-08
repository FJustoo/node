import { neon } from "@neondatabase/serverless";
import dotenv from "dotenv";
import postgres from "postgres";

dotenv.config();

export const sql = neon(process.env.DATABASE_URL);
