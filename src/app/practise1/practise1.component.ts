import { Component } from '@angular/core';

@Component({
  selector: 'app-practise1',
  imports: [],
  templateUrl: './practise1.component.html',
  styleUrl: './practise1.component.css'
})
export class Practise1Component {
  // 方法可能是畫面觸發的跟另一個方法去觸發
  // 畫面可能是任何標籤去觸發
  // 觸發方法要寫在ts裡面
  // 方法的宣告流程
  // msg msg2是這個方法的區域變數
  // 方法的{}中就是用來放這個方法執行的內容程式

  booleanType: boolean = true;
  numberType: number = 211;
  stringType: string = "你好";
  arrayType: string[] = ["a","b","c"];
  arrayType2: Array<string> = ["a","b","c"];


  tupleTyle: [boolean , string , number , number] = [true , "你好" , 111 , 211];
  anyType : any = [2 , 45 ,697];

  ngOnInit():void{
    // no.1
    // for(let i=1;i<51;i++){
    //   console.log(i);
    // }
    // no.2
    // for(let i=1;i<51;i++){
    //   if(i%2 == 0){
    //     console.log(i);
    //   }
    // }
    // no.3
    // for(let i=1;i<51;i++){
    //   if(i%3 == 2){
    //     console.log(i);
    //   }
    // }
    // no.4
    // let data = [
    //   {
    //     name:'小明',
    //     age:10
    //   },
    //   {
    //     name:'小陳',
    //     age:24
    //   },
    //   {
    //     name:'小王',
    //     age:16
    //   }
    // ]
    // // item, index, array必須按照這個順序
    // data.forEach((item, index, array) =>{
    //   if (item.name == '小王') {
    //     item.age = 18;
    //   }
    // })
    // console.log(data);
    // no.5
    // let numberArray = [4,5,1,2,7,9,12,15,13];
    // // 下面let了初始值也就是4
    // let minArray = numberArray[0];
    // numberArray.forEach(num =>{
    //   if(num < minArray){
    //     minArray = num;
    //   }
    // }
    // );
    // console.log(minArray);
    // // no.6
    // let nameString = '你好我是Allen';
    // let answerString = '';
    // // 倒著寫方法
    // for(let i=nameString.length -1;i>=0;i--){
    //   answerString = answerString + nameString[i];
    // }
    // console.log(answerString);
    // // no.7
    // let nameString1 = '我是Allen，你好';
    // // 印出名字
    // console.log(nameString1.slice(nameString1.indexOf('Allen'),nameString1.indexOf('Allen')+5));
    // console.log(nameString1);
    // no.8
    // console.log(200-50-3*40);
    // // no.9
    // console.log(5000-(10*50+10*40)*0.9);
    // // no.10
    // let jsonData = [
    //   {
    //     userName:'Allen',
    //     payMoney:500
    //   },
    //   {
    //     userName:'Ben',
    //     payMoney:20
    //   },
    //   {
    //     userName:'Eric',
    //     payMoney:120
    //   },
    // ]
    // let vipString = [];
    // for(let data of jsonData){
    //  // 當paymoney>200，可以獲得vip，push.name
    //   if(data.payMoney > 200){
    //     vipString.push(data.userName);
    //   }
    // }
    // console.log(vipString);


    // 當你要用數字跟其他數據類型作計算時，必須將其他類型的資料(string)轉換成數字
    // 要確定其他類型(string)的資料內容必須是數字否則計算會出錯
    // let numberData : number = 3;
    // let stringData : string = 'A你5好';
    // let answer : number;
    // answer = numberData * parseInt(stringData);
    // console.log(answer);
    // console.log(你要呈現出來的變數資料)

    // 當你在數字前面後者後面加上string的資料時，系統會自動轉換為文字並組合起來
    // console.log(''+numberData);
    // 正規的轉換方式是使用String(你要轉換的資料)會將你丟進去的資料轉為String丟出來
    // console.log(String(numberData));

    // 文字要怎麼組合? 直接使用
    // let str1: string = '你'
    // let str2: string = '好'
    // console.log(str1 + str2);

    // string '' ""
    // array []
    // json{}
    // JSON資料可以假設是一本書(資料的集合)
    // 每個章節都有自己的內容(可以是任意資料類型)
    // JSON的資料類型通常為any因為裡面內容是自己定義的
    // 也可以用interface去自訂義JSON的資料類別
    // let jsonData:any = {
    //   name: 'Allen',
    //   age: 30,
    //   jsonData2 : {
    //     a: 123,
    //     b: ['a','d']
    //   }
    // }
    // 要怎麼去或者每一個章節(資料)中的內容 就直接呼叫jsonData.章節(資料)的名稱
    // console.log(jsonData.name);
    // console.log(jsonData);
    // console.log(JSON.stringify(jsonData));

    // let stringData = {"name":"Allen","age":30,"jsonData2":{"a":123,"b":["a","d"]}}
    // let num: number = 1;
    // num = 2;
    // 月份從0開始，要+1
    // 周數也是從0開始 0為周日
    // 日期格式 yyyy/mm/dd hh/mm/ss
    // let today = new Data();
    // console.log(data.gatMonth());
    // let newData = new Data('2023/01/03 13:31:13');
    // console.log(newData);

    // let newString: string = 'Allen';
    // .console.log(newString.length);
    // console.log(newString.slice(2,4));
    // console.log(newString.indexOf('le'));

    // let arrayData = ['a','b','c'];
    // console.log(arrayData.length);
    // 陣列.splice(要刪除的資料的位置，從要刪除的資料位置開始要刪除幾筆)
    // 如果只給他一個數字代表從該位數開始都要刪除
    // arrayData.splice(1,1);
    // res為自行設定的區域變數(可自行命名)
    // res代表的意思 就是你的陣列資料執行到哪一筆內容
    // arrayData = arrayData.filter((res) =>{
    // .  return res =='B'|| res == 'C'
    // });
    // 上下兩種寫法相同
    // arrayData = arrayData.filter(function(res) {
    //   return res =='B'|| res == 'C'
    // });
    //

    // console.log(arrayData);
    // for迴圈
    // let arrayData2 =[];
    // for (let data of arrayData){
    //  if (data =='b'|| data =='c'){
    //    arrayData2.push(data);
    //  }
    // }
    // console.log(arrayData2);

    // arrayData.forEach((item, index, array) =>{
    //   console.log(item);
    //   console.log(index);
    //   console.log(array);
    //   arrayData[index] = item + '+1';
    // })
    // item代表的意思就是這個陣列資料執行到哪一筆的內容
    // index代表的意思就是現在執行到第幾筆資料
    // array代表的意思就是跑foreach的陣列資料

    // for(設定初始值 ; 設定結束的條件 ; 遞增)
    // for(let i =0; i<10;i++){
    //   console.log(i);
    // }
    // javaScript寫法
    // for(let i =0; i<arrayData.length;i++){
    //   console.log(i);
    //   console.log(arrayData[i]);
    //   if(arrayData[i] == 'b'){
    //     console.log(i);
    //   }
    // }

    // typeScript寫法
    // res為自行宣告的變數名稱 代表的是執行到哪幾筆資料的內容
    // for(let res of arrayData){
    //   console.log(res);
    //   if(res == 'b'){
    //    console.log(i);
    // }
    // }

    // let a = 15, b = 20;
    // if(a>b){
    //   console.log("a大");

    // }
    // else{
    //   console.log("b大");
    // }

    // let today = ;

    // let jsonData = {
    //   name: "Allen",
    //   age: 12,
    //   sex:"M",
    //   json:{
    //     test:"A"
    //   },
    //   props:[
    //     {
    //       prop:"蘑菇"
    //     },
    //     {
    //       prop:"金幣"
    //     },
    //   ]

    // }
    // console.log(jsonData);
    // 新開一個空陣列去存放編輯完的資料
    // let newProps = [];
    // 將資料跑回圈並且更改名稱再塞進去陣列中
    // for (let data of jsonData.props){
    //   newProps.push({
    //     userProp:data.prop
    //   })
    // }

    // let jsonData2 = {
    //   userName: jsonData.name,
    //   userAge: jsonData.age,
    //   userSex: jsonData.sex,
    //   userJson: jsonData.json,
    //   userProps: jsonData.props
    // }
    // console.log(jsonData2);


  }
}





