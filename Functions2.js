/*
Factorial using function.

function fact(n){
    let fact=1
    for (let i=1;i<=n;i++){
        fact=fact*i;
    }
    return fact;
}
console.log("Factorial:",fact(5));

Prime number using function.

function is_prime(n){
    if (n<=1){
        return "Not prime";
    }
    for (let i=2;i<parseInt(n/2);i++){
        if (n%i==0){
            return 'Not Prime';
        }
    }
    return 'Prime';
}
console.log(is_prime(10))

Palindrome number using function.

function is_pallindrome(n){
    let bkp=n;
    let rev=0;
    while(n>0){
        let d=n%10;
        rev=rev*10+d;
        n=Math.floor(n/10);

    }
    if (bkp==rev){
        return "pallindrome";
    }
    else {
        return "Not Pallindrome";
    }

}
console.log(is_pallindrome(121));

Armstrong number using function.

function is_armstrong(n){
    let bkp=n;
    let temp=n;
    let d=n.toString().length;
    let sum=0;

    while(temp >0){
        let rem =temp%10;
        sum=sum+Math.pow(rem,d)
        temp=Math.floor(temp/10)

    }
    if (sum==bkp){
        return "Armstrong"
    }
    else{
        return "Not Armstrong"
    }
}
console.log(is_armstrong(153))

Reverse a number using function.

function rev_num(n){
    let rev=0;
    while (n>0){
        let d=n%10;
        rev=rev*10+d;
        n=Math.floor(n/10);
    }
    return rev;
}
console.log(rev_num(1234));

Sum of digits using function.

function sum_of_digits(n){
    let s=0;
    while(n>0){
        let d=n%10;
        s=s+d;
        n=Math.floor(n/10);
    }
    return s;
}
console.log(sum_of_digits(12345));

Fibonacci series using function.

function fibo_series(n){
    let a=0;
    let b=1;

    for (let i=1;i<=n;i++){
        console.log(a);

        let c=a+b;
        a=b;
        b=c;
    }
}
fibo_series(7);

GCD of two numbers using function.

function gcd(a,b){
    while (b!==0){
        let temp =b;
        b=a%b;
        a=temp;
    }
    return a;
}
console.log('GCD:',gcd(12,18));

LCM of two numbers using function.

function lcm(a,b){
    let x=a;
    let y=b;
    
    while (y!==0){
        let temp=y;
        y=x%y;
        x=temp;
    }
    let gcd =x;
    return Math.abs(a*b)/gcd;
}
console.log('LCM:',lcm(12,18));

Leap year using function.

function leap_year(year){
    if(year%400===0){
        return 'Leap year';
    }
    else if (year%100 ===0){
        return 'Not a leap year';
    }
    else if (year%4 ===0){
        return "Leap year";
    }
    else{
        return "Not a leap year";
    }
}
console.log(leap_year(2024));

*/

