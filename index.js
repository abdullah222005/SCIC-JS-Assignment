// Problem-1
const input1 = 'hello';
function getInverse(){
    return input1.split('').reverse().join('');
}
const result1 = getInverse(input1)
// console.log(result1);



// Problem-2
const input2 = "programming";
function getVowelsCount(){
    let count = 0;
    if (input2.toLowerCase().includes("a")) {
      count++;
    }
    if (input2.toLowerCase().includes("e")) {
      count++;
    }
    if (input2.toLowerCase().includes("i")) {
      count++;
    }
    if (input2.toLowerCase().includes("o")) {
      count++;
    }
    if (input2.toLowerCase().includes("u")) {
      count++;
    }
    return count;
}
const result2 = getVowelsCount(input2);
// console.log(result2);



// Problem-3
const input3 = 'madam';
function justifyPalindrome(){
    let result = null;
    if(input3.toLowerCase()[0] == input3.toLowerCase()[input3.length-1]){
        result = true;
    }else{
        result = false;
    }
    return result;
}
const result3 = justifyPalindrome(input3);
// console.log(result3);



// Problem-4
const input4 = [5, 1, 9, 3];
function findHighest(){
    let tempValue = input4[0];
    for(const num of input4){
        if(tempValue < num){
            tempValue = num;
        }
    }
    return tempValue;
}
const result4 = findHighest(input4)
// console.log(result4);



// Problem-5
const input5 = [1, 2, 2, 3, 4, 4];
function removeDuplicates(){
    let result = [];
    for(const num of input5){
        if(result.includes(num)){
        }
        else{
            result.push(num);
        }
    }
    return result;
}
const result5 = removeDuplicates(input5);
// console.log((result5));



// Problem-6
const input6 = [1, 2, 3, 4];
function sumOfArray(){
    let result = 0;
    for(const num of input6){
        result += num;
    }
    return result;
}
const result6 = sumOfArray(input6);
// console.log((result6));



// Problem-7
const input7 = [1, 2, 3, 4, 5, 6];
function findEvenNumbers() {
  let evens = [];
  for (let num of input7) {
    if (num % 2 === 0) {
      evens.push(num);
    }
  }
  return evens;
}
const result7 = findEvenNumbers(input7);
// console.log((result7));



// Problem-8
const input8 = "hello world";
function capitalizeWords() {
  let words = input8.split(" ");
  let result = [];
  for (let word of words) {
    result.push(word.charAt(0).toUpperCase() + word.slice(1));
  }
  return result.join(" ");
}
const result8 = capitalizeWords();
// console.log(result8);



// Problem-9
const input9 = 5;
function factorial() {
  let result = 1;
  for (let i = 1; i <= input9; i++) {
    result *= i;
  }
  return result;
}
const result9 = factorial();
// console.log(result9); 



// Problem-10
function pingPong() {
  let result = [];
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      result.push("PingPong");
    } else if (i % 3 === 0) {
      result.push("Ping");
    } else if (i % 5 === 0) {
      result.push("Pong");
    } else {
      result.push(i);
    }
  }
  return result;
}
const result10 = pingPong();
// console.log(result10); 



