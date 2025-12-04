/* eslint-disable prettier/prettier */
import { IsNotEmpty, IsMongoId } from 'class-validator';

export class createAnswerDto {
  @IsMongoId()
  @IsNotEmpty()
  readonly userId: string;

  @IsMongoId()
  @IsNotEmpty()
  readonly sentenceId: string;

  @IsNotEmpty()
  readonly wordText: string;

  @IsNotEmpty()
  wordAudioUrl: string;
}
