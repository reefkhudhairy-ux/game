/* eslint-disable prettier/prettier */
import { Controller, Get } from '@nestjs/common';
import { SentencesService } from './sentences.service';
import { sentence } from 'src/schemas/sentence.schema';

@Controller('sentences')
export class SentencesController {
  constructor(private readonly sentencesService: SentencesService) {}

  @Get('random')
  async findRandom(): Promise<sentence> {
    return this.sentencesService.findRandom();
  }
}
