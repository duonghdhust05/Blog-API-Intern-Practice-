import 'dotenv/config';
import { defineConfig, env } from '@prisma/config';

export default defineConfig({
  datasource: {
    url: env('DATABASE_URL'),
    ...(process.env.DIRECT_URL && { directUrl: env('DIRECT_URL') }),
  },
});
