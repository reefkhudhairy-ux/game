import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface previousAnswer {
  wordText: string;
  wordAudioUrl: string;
}
@Component({
  selector: 'app-game',
  imports: [FormsModule, CommonModule],
  templateUrl: './game.component.html',
  styleUrl: './game.component.css',
  standalone: true,
})
export class GameComponent implements OnInit {
  userId: string | null = null;
  userName: string | null = null;
  currentSentence: any = '';
  wordText: string = '';

  isRecording: boolean = false;
  isRecorded: boolean = false;

  mediaRecorder: MediaRecorder | undefined;
  currentStream: MediaStream | undefined;
  audioChunks: Blob[] = [];
  audioBlob: Blob | null = null;

  public previousAnswers: previousAnswer[] = [];
  selectedAudioUrl: string = ' ';

  // previousAnswers = [];
  // allSentences: any[] = [];
  // usedSentences : any[] = [];
  // public currentSentences: any | undefined;

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit(): void {
    this.userId = localStorage.getItem('playerId');
    this.userName = localStorage.getItem('playerName');

    if (!this.userId) {
      this.router.navigate(['/']);
      return;
    }
    this.loadNextSentence();
  }

  loadNextSentence() {
    // this.currentSentence = null;
    this.wordText = '';
    this.audioBlob = null;
    this.api.getSentence().subscribe({
      next: (response: any) => {
        if (!response || !response.sentence) {
          this.router.navigate(['/end']);

          return;
        }
        this.currentSentence = response.sentence;
        this.previousAnswers = response.previousAnswers || [];
      },
      error: () => {
        console.error('falied to load sentence');
      },
    });
  }

  playAudio(audioUrl: string) {
    const fullUrl = `http://192.168.201.110:3000/uploads/${audioUrl}`;
    const audio = new Audio(fullUrl);
    audio.play();
  }

  async getAudioFromDB(wordText: string, audioUrl: string){
    this.wordText = wordText;
    this.audioBlob= null;
    this.selectedAudioUrl = audioUrl;

        const fullUrl = `http://192.168.201.110:3000/uploads/${audioUrl}`;

      try{
        const response = await fetch(fullUrl);
        const audioBlob = await response.blob();

        this.audioBlob = audioBlob;
      } catch {
        console.error('error to load old audio')
      }
  }

  // async toggleRecording() {
  //   if (this.isRecording) {
  //     this.mediaRecorder?.stop();
  //     this.isRecording = false;

  //     this.currentStream?.getTracks().forEach((track) => track.stop());
  //     this.currentStream = undefined;
  //   } else {
  //     this.audioBlob = null;
  //     this.audioChunks = [];

  //     try {
  //       this.currentStream = await navigator.mediaDevices.getUserMedia({
  //         audio: true,
  //       });

  //       if (this.currentStream) {
  //         this.mediaRecorder = new MediaRecorder(this.currentStream, {
  //           mimeType: 'audio/webm',
  //         });
  //         this.mediaRecorder.ondataavailable = (event) => {
  //           this.audioChunks.push(event.data);
  //           console.log('audio is recorded', this.audioBlob?.size);
  //         };
  //         this.mediaRecorder.onstop = () => {
  //           this.audioBlob = new Blob(this.audioChunks, { type: 'audio/webm' });
  //           this.audioChunks = [];
  //         };
  //         this.mediaRecorder.start();
  //         this.isRecording = true;
  //       }
  //     } catch (error) {
  //       alert('لم يتم السماح للوصول للمايكرفون');
  //     }
  //   }
  // }

  async toggleRecording() {
    try {
      // If already recording
      if (this.isRecording) {
        this.mediaRecorder?.stop();
        this.isRecording = false;

        this.currentStream?.getTracks().forEach((track) => track.stop());
        this.currentStream = undefined;

        return;
      }

      // Reset
      this.audioBlob = null;
      this.audioChunks = [];
      this.isRecorded = false;

      // Start new recording
      this.currentStream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      this.mediaRecorder = new MediaRecorder(this.currentStream);

      // collect chunks
      this.mediaRecorder.ondataavailable = (event) => {
        this.audioChunks.push(event.data);
      };

      // when stop create blob
      this.mediaRecorder.onstop = () => {
        this.audioBlob = new Blob(this.audioChunks, {
          type: 'audio/webm;codecs=opus',
        });
        this.audioChunks = [];
        console.log('audio is recorded ', this.audioBlob);
        this.isRecorded = true;
      };

      // start recording
      this.mediaRecorder.start();
      this.isRecording = true;
    } catch (error) {
      alert('لم يتم السماح بالوصول للمايكروفون');
    }
  }
  onSubmit() {
    if (
      !this.userId ||
      !this.currentSentence ||
      !this.audioBlob ||
      !this.wordText
    ) {
      alert('جميع الحقول مطلوبة');
      return;
    }

    const formData = new FormData();
    formData.append('userId', this.userId);
    formData.append('sentenceId', this.currentSentence._id);
    formData.append('wordText', this.wordText);
    formData.append('audio', this.audioBlob, 'wordsGame_audio.webm');

    this.api.submitAnswer(formData).subscribe({
      next: () => {
        this.loadNextSentence();
      },
      error: () => {
        console.error('فشل ارسال الاجابه');
      },
    });
  }
}
