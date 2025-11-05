// function sum(a,b){
//     return(a+b)
// }

// console.log(sum(1,2));

// const calc = function sum(a,b){
//     return(a+b);
// }
// console.log(calc(1,2));

// const calc = (a,b) => a+b;
// console.log(calc(1,2));

// const double = (n) => (n)*2;
// console.log(double(2));

function countDown(n){

    if (n === 0){
        return;
    }
    console.log(n);
    countDown(n-1);
}
countDown(3);