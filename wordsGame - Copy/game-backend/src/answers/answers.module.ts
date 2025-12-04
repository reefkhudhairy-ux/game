import { Module } from '@nestjs/common';
import { AnswersController } from './answers.controller';
import { AnswersService } from './answers.service';
import { AnswerSchema, answer } from 'src/schemas/answer.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { MulterModule } from '@nestjs/platform-express';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: answer.name, schema: AnswerSchema }]),
    MulterModule.register({
      dest: './uploads/audio',
    }),
  ],
  controllers: [AnswersController],
  providers: [AnswersService],
})
export class AnswersModule {}
