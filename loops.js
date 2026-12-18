/* for loop

for (let i=1;i<=5;i++){
    console.log(i)
}

while loop

i=1;
while(i<=5){
    console.log(i);
    i=i+1;
}

do..while loop

i=1;
do{
    console.log(i);
    i++;
}while(i<=5);

for..of loop

let fruits = ["Apple", "Mango", "Orange"];
for (let fruit of fruits) {
    console.log(fruit);
}

for...in loop

let student = {
    name: "Akshitha",
    age: 22,
    course: "JavaScript"
};
for(let key in student){
    console.log(key);
}

for (let key in student) {
    console.log(student[key]);
}
*/




/*Factorial of a number 

let fact;
n=5;
fact=1;
for (let i=1;i<=n;i++){
    fact=fact*i;

}
console.log(fact);

Number lo digits count 

let n,cnt;
cnt=0;
n=1234;
while(n>0){
    cnt=cnt+1;
    n=Math.floor(n/10);
}
console.log(cnt);


Number digits sum calculate 

let n,sum;
n=12345;
s=0;
while(n>0){
    d=n%10;
    s=s+d;
    n=Math.floor(n/10);
}
console.log(s);

Number reverse 

let n,rev;
n=1234;
rev=0;
while(n>0){
    d=n%10;
    rev=rev*10+d;
    n=Math.floor(n/10);

}
console.log(rev);

Number palindrome check

let n,rev,bkp;
n=131;
bkp=n;
rev=0;
while(n>0){
    d=n%10;
    rev=rev*10+d;
    n=Math.floor(n/10);  
}
if (bkp==rev){
    console.log('Pallindrome');
}else {
    console.log('Not Pallindrome');
}

Prime number check 

let x,c;
c=1;
x=11;
for(let i=2;i<=parseInt(x/2);i++){
    if (x%i===0){
        c=0
        break;
    }
}
if(c===0){
    console.log("not prime")
}
else {
    console.log("prime")
}

 */



