import { Component , inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogRef,
    MAT_DIALOG_DATA} from '@angular/material/dialog';

@Component({
  selector: 'app-practise5',
  imports: [
    FormsModule,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions
  ],
  templateUrl: './practise5.component.html',
  styleUrl: './practise5.component.css'
})
export class Practise5Component {
  // inject跟建構式constructor功能類似
  // 讓左邊的全域變數內容登於inject()內的套件
  // 這邊是讓dialogRef等於我們放在<>內的dialog
  // 讓我們後面關閉的時候可以指定關閉哪個dialog
  readonly dialogRef = inject(MatDialogRef<Practise5Component>);
  // 這邊是讓data等於開啟dialog的時候傳遞進來的內容
  // any是你傳遞進來的資料類型
  readonly data = inject<any>(MAT_DIALOG_DATA);

  ngOnInit(): void {
    console.log(this.data);
    setTimeout(() => {
      console.log('Allen');
    },3000);
  }

  onNoClick(){
    this.dialogRef.close();
  }
  safeData(){
    let returnData = 'Allen';
    // dialogRef.close()可以是單純的關閉dialog
    // 也可以將要傳遞出去的內容賽進去()中
    this.dialogRef.close(returnData);
  }
}
