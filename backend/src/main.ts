import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as dotenv from 'dotenv';

dotenv.config();

async function main() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: /^http:\/\/(localhost|127\.0\.0\.1):\d+$/,
    credentials: true,
  });

  await app.listen(8000, '0.0.0.0', () => {
    console.log(`Server listening at http://0.0.0.0:8000`);
  });
}

main();
