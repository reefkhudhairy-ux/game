/* eslint-disable prettier/prettier */
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type SentenceDocument = sentence & Document;

@Schema({ timestamps: true })
export class sentence {
  @Prop({ required: true })
  sentence: string;

  @Prop({ required: true })
  keyword: string;

  @Prop({ required: true })
  hint: string;
}

export const SentenceSchema = SchemaFactory.createForClass(sentence);
