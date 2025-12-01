//1

function getSum(...number) {
    sum=0;
    for(item of number){
        sum=sum+item;
    }
    return sum;
    
}


console.log(getSum(10, 50, 6, 7, 8, 11, 6, 3, 9));

//2

let user = {
    firstname: 'giorgi',
    lastname: 'saakadze',
    isloggedin: true 
}


const showName=function(user){
   return  user.isloggedin?`${user.firstname} ${user.lastname}`:false;
}
console.log(showName(user));

//3
const getEvenOdd = (num) => num % 2 === 0 ? 'this number is even' : 'this number is odd';

console.log(getEvenOdd(6));

