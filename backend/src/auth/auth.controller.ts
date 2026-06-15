import {
  Body,
  Controller,
  Inject,
  Post,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(@Inject(AuthService) private readonly authService: AuthService) {}

  @Post('login')
  login(@Body() body: { password?: string }) {
    const password = body?.password;
    if (typeof password !== 'string' || password.length === 0) {
      throw new UnauthorizedException('Password richiesta');
    }
    return this.authService.login(password);
  }
}
