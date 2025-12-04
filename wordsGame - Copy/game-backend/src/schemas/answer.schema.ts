/* eslint-disable prettier/prettier */
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';
import { user } from './user.schema';
import { sentence } from './sentence.schema';

export type AnswerDocument = answer & Document;

@Schema({ timestamps: true })
export class answer {
  @Prop({ required: true, type: mongoose.Schema.Types.ObjectId, ref: 'user' })
  userId: user;

  @Prop({
    required: true,
    type: mongoose.Schema.Types.ObjectId,
    ref: 'sentence',
  })
  sentenceId: sentence;
  @Prop({ required: true })
  wordText: string;
  @Prop({ required: true })
  wordAudioUrl: string;
}

export const AnswerSchema = SchemaFactory.createForClass(answer);
