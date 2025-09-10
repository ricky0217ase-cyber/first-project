import { Component } from '@angular/core';

@Component({
  selector: 'app-practise2',
  imports: [],
  templateUrl: './practise2.component.html',
  styleUrl: './practise2.component.css'
})
export class Practise2Component {
    quest = {
    id: 1,
    title: '範例問卷標題',
    sDate: '2024/11/06',
    eDate: '2024/12/23',
    explain: '問卷說明問卷說明問卷說明問卷說明問卷說明問卷說明\
              問卷說明問卷說明問卷說明問卷說明問卷說明問卷說明\
              問卷說明',
    questArray: [
      {
        questId: 1,
        need: true,
        questName: '請選擇最喜歡的運動',
        type: 'M',
        options: [
          { optionName: '籃球', code: 'A' },
          { optionName: '足球', code: 'B' },
          { optionName: '桌球', code: 'C' },
        ]
      },
      {
        questId: 2,
        need: true,
        questName: '請選擇最喜歡的運動員',
        type: 'Q',
        options: [
          { optionName: '梅西', code: 'A' },
          { optionName: '內馬爾', code: 'B' },
          { optionName: '鈴木一郎', code: 'C' },
        ]
      },
      {
        questId: 3,
        need: false,
        questName: '請輸入你想跟他們說的話',
        type: 'T',
        options: []
      },
      {
        questId: 4,
        need: false,
        questName: '請選擇最喜歡的運動員2',
        type: 'Q',
        options: [
          { optionName: '梅西', code: 'A' },
          { optionName: '內馬爾', code: 'B' },
          { optionName: '鈴木一郎', code: 'C' },
        ]
      },
      {
        questId: 5,
        need: true,
        questName: '請選擇最喜歡的運動2',
        type: 'M',
        options: [
          { optionName: '籃球', code: 'A' },
          { optionName: '足球', code: 'B' },
          { optionName: '桌球', code: 'C' },
        ]
      },
    ]
  }
}
