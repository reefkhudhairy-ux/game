/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { sentence, SentenceDocument } from '../schemas/sentence.schema';
import { answer } from 'src/schemas/answer.schema';

@Injectable()
export class SentencesService {
  constructor(
    @InjectModel(sentence.name) private sentenceModel: Model<SentenceDocument>,
    @InjectModel(answer.name) private answerModel: Model<answer>,
  ) {}

  private usedSentenceIds = new Set<string>();

  // async findRandom(): Promise<sentence> {
  //   const remainingSentences = await this.sentenceModel.find({
  //   _id:{$nin: Array.from(this.usedSentenceIds)}
  //   })
  //   if (remainingSentences.length==0){
  //     this.usedSentenceIds.clear();
  //     return null;
  //   }

  //   const randomIndex = Math.floor(Math.random()* remainingSentences.length);
  //   const selectedSentences = remainingSentences[randomIndex];

  //   this.usedSentenceIds.add(selectedSentences._id.toString());
  //   return selectedSentences;
  // }

  async findRandom(): Promise<any> {
    const remainingSentences = await this.sentenceModel.find({
      _id: { $nin: Array.from(this.usedSentenceIds) },
    });
    if (remainingSentences.length == 0) {
      this.usedSentenceIds.clear();
      return null;
    }

    const randomIndex = Math.floor(Math.random() * remainingSentences.length);
    const selectedSentences = remainingSentences[randomIndex];

    this.usedSentenceIds.add(selectedSentences._id.toString());

    const answers = await this.answerModel
      .find(
        { sentenceId: selectedSentences._id },
        { wordText: 1, wordAudioUrl: 1, _id: 0 },
      )
      .exec();

    const uniqueAnswers = answers.reduce((acc, current) => {
      const wordText = current.wordText;
      if (!acc.find((item) => item.wordText == wordText)) {
        acc.push(current);
      }
      return acc;
    }, []);

    return {
      sentence: selectedSentences,
      previousAnswers: uniqueAnswers,
    };
  }

  async data() {
    const count = await this.sentenceModel.countDocuments();
    if (count > 0) return;

    const sentences = [
      { sentence: '—— يلعب عند الباب', keyword: 'طفل', hint: 'كلمة بمعنى طفل' },
      { sentence: 'شفت —— يمشي', keyword: 'رجل', hint: 'كلمة بمعنى رجل' },
      {
        sentence: 'قابلت —— جميلة',
        keyword: 'امرأة',
        hint: 'كلمة بمعنى امرأه',
      },
      {
        sentence: 'من بعد ما سمع الخبر وهو ——',
        keyword: 'زعلان',
        hint: 'كلمة بمعنى زعلان',
      },
      {
        sentence: 'رجع من العمل وهو ——',
        keyword: 'تعبان',
        hint: 'كلمة بمعنى تعبان/مرهق',
      },
      {
        sentence: 'تعطلت السيارة وسط ——',
        keyword: 'طريق',
        hint: 'كلمة بمعنى طريق',
      },
    ];
    await this.sentenceModel.insertMany(sentences);
    console.log('data is inserted ');
  }
}
