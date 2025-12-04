/* eslint-disable prettier/prettier */
import { Module, OnModuleInit } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SentencesModule } from './sentences/sentences.module';
import { AnswersModule } from './answers/answers.module';
import { MongooseModule } from '@nestjs/mongoose';
import { SentencesService } from './sentences/sentences.service';
import { UsersModule } from './users/users.module';
import { MulterModule } from '@nestjs/platform-express';
@Module({
  imports: [
    // ConfigModule.forRoot({
    //   isGlobal: true,
    // }),
    SentencesModule,
    AnswersModule,
    MongooseModule.forRoot('mongodb://mongo:27017/wordsGame'),
    UsersModule,
    SentencesModule,
    MulterModule.register({
      dest: './uploads',
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements OnModuleInit {
  constructor(private readonly sentencesService: SentencesService) {}

  async onModuleInit() {
    await this.sentencesService.data();
  }
}

// MongooseModule.forRootAsync({
//   useFactory: () => ({
//     uri: process.env.MONGO_URI || 'mongodb://localhost:27017/wordsgame',
//   }),
// }),
