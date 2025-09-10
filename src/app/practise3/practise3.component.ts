import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-practise3',
  imports: [
    FormsModule
  ],
  templateUrl: './practise3.component.html',
  styleUrl: './practise3.component.css'
})
export class Practise3Component {
  sDate!: string;
  eDate!: string;
  questionType: 's' | 'm' | 't' | null = null;
  questionText = '';
  options: string[] = [];
  newOption = '';
  selectedOption: string | null = null;
  selectedOptions: string[] = [];
  textAnswer = '';

  // 選擇題型
  chooseQuestion( type: 's' | 'm' | 't' ){
    this.questionType = type;
  }
  // 新增選項
  addOption() {
    if (this.newOption.trim()) {
      this.options.push(this.newOption.trim());
      this.newOption = '';
    }
  }

  // 多選題勾選
  toggleMultiple(option: string, event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    if (checked) {
      this.selectedOptions.push(option);
    } else {
      this.selectedOptions = this.selectedOptions.filter(o => o !== option);
    }
  }
  // 送出答案
  submit() {
    if (!this.questionText.trim()) {
      alert('請先輸入題目');
      return;
    }


  }

}




