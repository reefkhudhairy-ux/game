/* eslint-disable prettier/prettier */
import {
  Body,
  Controller,
  HttpException,
  HttpStatus,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { AnswersService } from './answers.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { createAnswerDto } from './dto/create-answer.dto';
import { Express } from 'express';
import * as fs from 'fs';
import * as path from 'path';
import * as ffmpeg from 'fluent-ffmpeg';

const storage = diskStorage({
  destination: './uploads',
  filename: (req, file, callback) => {
    const ext = file.mimetype.split('/')[1];
    const uniName = `${Date.now()}-${Math.round(Math.random() * 1e9)}.${ext}`;
    callback(null, uniName);
  },
});
@Controller('answers')
export class AnswersController {
  constructor(private readonly answersServices: AnswersService) {}

  @Post()
  @UseInterceptors(FileInterceptor('audio', { storage }))
  async submitAnswer(
    @Body() CreateAnswerDto: createAnswerDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (file) {
      const originPath = file.path;
      const newFileName = `answer-${Date.now()}.mp3`;
      const newPath = path.join(file.destination, newFileName);

      await new Promise((resolve, reject) => {
        ffmpeg(originPath)
          .toFormat('mp3')
          .addOutputOptions(['-codec:a libmp3lame', '-q:a 2'])
          .on('error', (err) => {
            console.error('TRANSCODING ERROR', err);
            fs.unlink(originPath, () => {});

            reject(
              new HttpException(
                'audio conversation failed',
                HttpStatus.INTERNAL_SERVER_ERROR,
              ),
            );
          })
          .on('end', () => {
            fs.unlink(originPath, () => {});
            resolve(true);
          })
          .save(newPath);
      });
      CreateAnswerDto.wordAudioUrl = newFileName;
      return this.answersServices.create(CreateAnswerDto, newPath);
    }
    if (!file) {
      throw new Error('يجب ارفاق ملف صوت');
    }
    console.log('استقبل اليانات');
  }
}
