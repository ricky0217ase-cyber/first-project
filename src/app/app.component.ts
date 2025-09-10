import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';
import Chart from 'chart.js/auto';
import { MatDialog } from '@angular/material/dialog';
import { Practise5Component } from './practise5/practise5.component';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';

@Component({
  selector: 'app-root',
  imports: [
    MatTabsModule,
    MatButtonModule,
    RouterLink,
    RouterOutlet,
    FormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatProgressSpinnerModule
],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'demo5';
  tsetTitle:string = '我是標題';
  testContent:string = '我是內容';
  photo:string = 'https://hansiangpets.com.tw/wp-content/uploads/migra/blog/e1c708359f7d612d085977d057f3965b8ae1e436.jpg';
  change(newImageSrc: string){
    this.photo = newImageSrc;
  }
    constructor(private router:Router){


  }
  links = [
    {
      name: 'Practise1',
      url: '/practise1'
    },
    {
      name: 'Practise2',
      url: '/practise2'
    },
    {
      name: 'Practise3',
      url: '/practise3'
    }
  ];
  activeLink = this.links[0].name;

  // addLink() {
  //   this.links.push(`Link ${this.links.length + 1}`);
  // }
  selectData!: string;
  selected = '';

  ngAfterViewInit(): void {
    //Called after ngAfterContentInit when the component's view has been initialized. Applies to components only.
    //Add 'implements AfterViewInit' to the class.
    // 獲取 canvas 元素
    let ctx = document.getElementById('chart') as HTMLCanvasElement;
    for(let chartData of this.chartArray){
      let ctx = document.getElementById(chartData.id) as HTMLCanvasElement;

      let data1 ={
        labels: chartData.labels,
        datasets:[
          {
            label: chartData.label,
            data: chartData.data,
            backgroundColor: chartData.backgroundColor,
            hoverOffset: 7,
          },
        ],
      }

      let chart = new Chart(ctx, {
      //pie是圓餅圖,doughnut是環狀圖
      type: 'pie',
      data: data1,
      });
    };

  // // 設定數據
  // let data = {
  //   // x 軸文字
  //   labels: ['餐費', '交通費', '租金'],
  //   datasets: [
  //     {
  //       // 上方分類文字
  //       label: '支出比',
  //       // 數據
  //       data: [12000, 3000, 9000],
  //       // 線與邊框顏色
  //       backgroundColor: [
  //         'rgb(255, 99, 132)',
  //         'rgb(54, 162, 235)',
  //         'rgb(255, 205, 86)',
  //       ],
  //       //設定hover時的偏移量，滑鼠移上去表會偏移，方便觀看選種的項目
  //       hoverOffset: 7,
  //     },
  //   ],
  // };

  // // 創建圖表
  // let chart = new Chart(ctx, {
  //   //pie是圓餅圖,doughnut是環狀圖
  //   type: 'pie',
  //   data: data,
  // });


  }

  chartArray = [
    {
      id: 'A1',
      labels: ['狗', '貓', '黃金鼠'],
      label: '寵物',
      data: [300, 500, 100],
      backgroundColor: ['#d234c9', '#34cdd2ff', '#3469d2ff']
    },
    {
      id: 'A2',
      labels: ['買房', '租房', '住家裡'],
      label: '居住',
      data: [100, 500, 300],
      backgroundColor: ['#34d23fff', '#6934d2ff', '#d23434ff']
    }
  ]

  // 讓全域變數dialog等於套件Matdialog
  readonly dialog = inject(MatDialog);
  openDialog(){
    const dialogRef = this.dialog.open(Practise5Component,{
      data: 'Eric',
      width: '300px',
      height: '300px'
    });

    dialogRef.afterClosed().subscribe((res) =>{
      console.log(res);
    });
  }
}
