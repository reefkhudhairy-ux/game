import { Module } from '@nestjs/common';
import { SentencesService } from './sentences.service';
import { SentencesController } from './sentences.controller';
import { SentenceSchema, sentence } from '../schemas/sentence.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { answer, AnswerSchema } from 'src/schemas/answer.schema';
@Module({
  imports: [
    MongooseModule.forFeature([
      { name: sentence.name, schema: SentenceSchema },
      { name: answer.name, schema: AnswerSchema },
    ]),
  ],
  providers: [SentencesService],
  controllers: [SentencesController],
  exports: [SentencesService],
})
export class SentencesModule {}
