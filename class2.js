// arr=[1,2,4,56,7]
// let i
// for(i=0;i<5;i++){
//     if(arr[i]%2==0)
//         console.log(arr[i])
// }


//-------------const in obj and array---------//
// const person={key:"Hello"}
// console.log(person.key)
// person.key="Bye"//const is mutable but does not allow reassignment(objects and array)
// console.log(person.key)

// const arr=["HTML","CSS","JS"]
// console.log(arr)
// arr.push("PYTHON")
// console.log(arr)



// const sales="Toyota"
// function carType(name){
//     return name==="Honda"?name:"Sorry we dont sell this car"
// }

// const car={carn:"City",getCar:carType("Ciaz"),Special:sales}//object key can have function call or other variable call as values as well
// console.log(car.carn)
// console.log(car.getCar)
// console.log(car.Special)



//----------FOR EACH LOOP-----------//
// const color=["Red","Black","White"];
// color.forEach((i)=>console.log(i));//i collects the value bought by the loop 

// //-----to add three to each value of array using for each loop------//
// const arr=[1,2,3,4,5]
// arr.forEach((i,a)=>{//i is for value and a is for index of the array
//    arr[a]=i+3
// })
// console.log(arr)



//--------FOR IN LOOP(usually we use to work on indexes and objects)---------//
const color=["Red","Black","White"];
for(const i in color){//i is the index variable 
    console.log(i,color[i])
}

//----to add three to each value of actual array using for in loop
const arr=[1,2,3,4,5]
for(const i in arr){
    arr[i]=arr[i]+3
}

console.log(arr)

//for in loop in objects 
const user={name:"Robins",age:25,Hobby:"Coding"}
for(const index in user){
    console.log(index,user[index])//cannot use . as we use dot if it refers to a key of the object but there is no key named as index
}

//------------FOR OF LOOP(to work on arrays)---------//
const language=["HTML","CSS","JS"]
for(const i of language){//i is not for index it directly stores the value at the index 
    console.log(i)
}

//***Note:for in for index and for of for values***//