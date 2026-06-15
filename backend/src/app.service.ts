import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): { message: string } {
    return {
      message:
        'Dolcegel API — vetrina prodotti, categorie, area amministrazione.',
    };
  }
}
