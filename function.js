
greet("User")
function greet(name){
    console.log(`Hello ${name}`)//back tick
}
//***NOTE-Normal functions follow hoisting property means u can call function before writing the function
//greet("Aastha")


//----------Function as an Expression--------//
const factorial=function(n){//anonymous function
    if(n==0||n==1)
        return 1;
    else return n*factorial(n-1);
}
console.log(factorial)//shows that it is a function call
console.log(factorial(4));


//------------React-------------//
//react is a library of js
//npm-node package manager for installation of anything 

//commands to create react app
//npm
//  create-react-app FirstApp ->slower and heavier
//npm create vite@latest ->faster and lighter with more features
//gitignore is used to hide the username password and personal credentials to be uploaded to the browser
//index.html->main.jsx->app.js
//jsx-javascript xml to create using html and working using js
//react works on component programming->write a part of code and call it whereever required