//1 & 19
let array1 = [14, 150, "css", null, "javascript", 25];
let array1New = array1.map((item) =>
  typeof item === "number"
    ? Math.pow(item, 2)
    : typeof item === "string"
    ? item.toUpperCase()
    : item
);
console.log(array1New);

//2

//let city = prompt("საქართველოს დედაქალაქი?").toLowerCase();
//console.log(city === "თბილისი" ? "სწორია" : "არასწორია");

//3

let array2 = ["hello1", 14, 24, "hello2"];
console.log(array2.filter((item) => typeof item === "number"));
//4
let languages = ["html", "css", "javascript", "python", "php"];

console.log(languages.filter((item) => item.length > 3));

//5

let words = ["Madrid", "rome", "Milan", "berlin"];
let wordsNew = words.filter((word) => word.includes("m") || word.includes("M"));
console.log(wordsNew);

//6
let link = "https://google.com";

let secure = function (item) {
  return item.includes("https://") ? "yes" : "no";
};
console.log(secure(link));

//7

let array7 = [5, 4, 3, 2, 1];
let array7New = array7.map((item) => item * item);
console.log(array7New);

//8 & 9

let word = "12345";
let arr = word.split("");
console.log(arr.reduce((sum, item) => sum + Number(item), 0));

//10

let arr1 = [1, 2];
let arr2 = [3, 4];
let arr3 = [5, 6];
console.log(arr1.concat(arr2).concat(arr3));

//11

let words1 = ["Madrid", "rome", "Milan", "berlin"];
let words2 = words1.splice(-2, 1, "strawberry");
console.log(words1);

//12

let info = "good day";
let ind = info.indexOf("day");
let day = info.slice(ind, ind + 3);
console.log(day);

//13

let lng = function (item) {
  return item.length;
};
console.log(lng(info));

//14

let arr4 = [5, 25, 89, 120, 36];
arr4.push("python", "javascript");

arr4.unshift("html");
arr4.unshift("css");
console.log(arr4.length);
arr4.shift();
arr4.pop();

//15

let fruits = ["ფორთოხალი", "ბანანი", "კივი"];
console.log(fruits.length);
fruits.push("ვაშლი", "ანანასი");
fruits.unshift("საზამთრო");
console.log(fruits.length);
fruits.splice(2, 0, "მანგო");
fruits.shift();
fruits.pop();
console.log(fruits.length);

//16

let array16 = [1, 2, 3, 4, 5];
array16.splice(3, 0, "a", "b", "c");
console.log(array16);

//17

let array17 = [15, 100, 25, 10, 36];
array17.splice(3, 1);
console.log(array17);

//18

let array18 = [1, 2, 3, 4, 5];
array18.splice(2, 1, "tree");
console.log(array18);

//20

let array20 = [12, 25, 3, 6, 8, 14, 7, 23];
let array20New = array20.map((item) => (item = item / 3));
console.log(array20New);

//21
let array21 = ["apple", "orange", "mango", "kiwi"];
array21.splice(2, 0, "strawberry", "avocado");
console.log(array21);

//22

let numbers = [12, 56, 18, 35, 10];
console.log(numbers.filter((item) => item % 2 === 0));

//23
let array23 = [1, 2, 3, 4, 5];
console.log(arr.reduce((multi, item) => multi * Number(item), 1));
