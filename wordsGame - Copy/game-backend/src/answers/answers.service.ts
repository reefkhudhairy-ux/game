/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { answer, AnswerDocument } from 'src/schemas/answer.schema';
import { createAnswerDto } from './dto/create-answer.dto';

@Injectable()
export class AnswersService {
  constructor(
    @InjectModel(answer.name) private answerModel: Model<AnswerDocument>,
  ) {}

  async create(
    CreateAnswerDto: createAnswerDto,
    audioPath: string,
  ): Promise<answer> {
    const answer = {
      ...CreateAnswerDto,
      wordAudio: audioPath,
    };
    const createdAnswer = new this.answerModel(answer);
    return createdAnswer.save();
  }
}
