import { Body, Controller, Post } from '@nestjs/common';
import { VectorStorageService } from './vector-storage.service.js';

@Controller("vector-storage")
export class VectorStorageController{
  constructor(private readonly service: VectorStorageService) {}
  
  @Post()
  async saveToDB(@Body() payloads: object[]): Promise<void>{
    await this.service.saveToDb(payloads);
  }
}