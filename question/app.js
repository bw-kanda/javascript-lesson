//Q1 変数
let name = 'ごっしー';
let greet = '私のニックネームは' + name + 'です。';
console.log(greet);

let age = 28;
console.log(`年齢は${age}歳です`);


//Q2 配列
const languages = ["JavaScript", "PHP", "Ruby", "Python", "Go"];

console.log(`私の好きな言語は${languages[0]}です。次は${languages[3]}を勉強してみたいです。`);
//テンプレートリテラル → 文章の中に ${変数名} を書くことで、その位置で変数の中身を展開することができる


//Q3 オブジェクト
let user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card',
};
console.log(user.age);


//Q4 配列 × オブジェクト
let playerList = [
  {
    name: 'John',
    age: 26,
    favorites: ['Card Game', 'Basket Ball', 'Programming'],
  },
  {
    name: 'Bob',
    age: 33,
    favorites: ['Tinder', 'The Legend of Zelda'],
  },
  {
    name: 'Michael',
    age: 22,
    favorites: ['Football', 'Smash Bros.'],
  },
];

console.log(playerList[1].favorites[1]);


//Q5 四則演算
let totalAge = playerList.reduce((sum, player) => sum + player.age, 0);

let averageAge = totalAge / playerList.length;

console.log(averageAge);


//Q6 関数
function sayHello() {
  console.log("Hello");
}

sayHello();

let sayWorld = function() {
  console.log("World");
};

sayWorld();


//Q7 メソッド
let newUser = {
  ...user,
  birthday: '2000-09-27',
  sayHello() {
    console.log("Hello！");
  }
};

console.log(newUser);

newUser.sayHello();


//Q8 引数
let calc = {};

calc.add = function(x, y) {
  console.log(x + y);
  };

calc.add(3, 4);

calc.subtract = function(x, y) {
  console.log(x - y);
};

calc.subtract(15, 5);

calc.multiply = function(x, y) {
  console.log(x * y);
};

calc.multiply(7, 7);

calc.divide = function(x, y) {
  console.log(x / y);
};

calc.divide(25, 5);

//Q9 返り値
function remainder(x, y) {
  return x % y;
}

let result = remainder(5, 3);

console.log("5 を 3 で割った余りは " + result + " です。");

//Q10 スコープ
//エラー
//function foo() {
  //let x = 1;
//}
//console.log(x);
//エラー出さないようにするには
//let x;
//function foo() {
  x = 1;
//}
//foo();
//console.log(x); 

//let x = 1; は関数 foo() の ローカルスコープ（関数の内部）で宣言されている。
//console.log(x) は グローバルスコープ（関数の外）で実行されているため、
//その範囲では x が 存在しない状態になる。
//関数の外でも使いたい場合は、関数の外で変数を定義すればいい。



//応用編 問題
//Q1 標準組み込みオブジェクト
const rand = Math.floor(Math.random() * 10);
console.log(rand);

//Q2 - 1 コールバック関数
setTimeout(function() {
  console.log("Hello World!");
}, 3000);

//Q2 - 2 コールバック関数
function printName(firstName, formatter) {
  console.log(formatter(firstName));
}

const addIntro = (name) => '私の名前は' + name + 'です。';

printName('神田', addIntro);

//Q3 if
let num = 5;

if (num > 0) {
  console.log("num is greater than 0");
} else if (num < 0) {
  console.log("num is less than 0");
} else {
  console.log("num is 0");
}

//Q4 for
let numbers = [];

for (let i = 0; i < 100; i++) {
  numbers.push(i);
}

console.log(numbers);

//Q5 for × if
let mixed = [4, '2', 5, '8', '9', 0, 1];

for (let i = 0; i < mixed.length; i++) {
  let value = mixed[i];
  if (typeof value === 'number') {
    if (value % 2 === 0) {
      console.log('even'); 
    } else {
      console.log('odd');  
    }
  } else {
    console.log('not number'); 
  }
}
