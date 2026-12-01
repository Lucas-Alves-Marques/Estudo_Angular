import { Component } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { TitleCasePipe } from '@angular/common';
import { DatePipe } from '@angular/common';

@Component({
  imports: [UpperCasePipe, TitleCasePipe, DatePipe],
  selector: 'app-pipes',
  styleUrl: './pipes.css',
  templateUrl: './pipes.html',
})
export class Pipes { 

  someText = 'Testando o pipe operator';

  today = new Date();

}
