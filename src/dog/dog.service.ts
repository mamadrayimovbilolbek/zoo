import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {
  public getHello(): string {
    return `wow-wow`
  }

  public introduce(): string {
    return `Hi my name is Rex`
  }

  public modifyDetail(): string {
    return `Successfully modified`
  }
}
