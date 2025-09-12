// let lists = [
//     1,2,3,4,5,6,7,8,9
// ]


// const generateName = ()=>{

// }


// lists.map(lists, index, ()=>{

// })

// var name = 'loveth'
// let name = 'loveth'
// name = 'seun'
// const name = 'loveth'
// name = 'seun'

// es6 - 
// es5

// String
// Number 
// Array - []
// Object - {}
// Boolean - true/false
// void - ()=>{} - arrow function

// function myFunction(){
//  console.log('hello');
 
// }

// const myFunction = ()=>{
//  console.log('hii');
// }

// myFunction()

// return statement

// const generateMatricNum = (year)=>{
//     let mat = Math.random() * 10000000
//     let matric = `${year}/${mat.toFixed()}`
//     // console.log(matric);

//     return matric    
// }


// console.log(generateMatricNum(2025));

// let seunMAtric = generateMatricNum(2025)
// let MangerMatric = generateMatricNum(2024)

// console.log(seunMAtric, MangerMatric);

// const generateAmount = (total) => {
//     let amt = Math.random() * 100000000
//     let balance = `${total}/${amt.toFixed()}`

//     return balance
// }

// console.log(generateAmount(2023));

// let mdBalance = generateAmount(2023)
// let AbdulBalance = generateAmount(2022)

// console.log(mdBalance,AbdulBalance);

// const getUserInfo = (added) => {
//     let info = Math.random() * 1000000
//     let name = `${added}${info.toFixed()}`
//     return name 
// }
// console.log(getUserInfo(2025));

// let ManagerVote = getUserInfo(2025)
// let RomshafrVote = getUserInfo(2025)

// console.log(ManagerVote, RomshafrVote);

// let arr = [1, 2, 3];
// arr.push(4);
// arr.pop();
// console.log(arr);



const generateMatricNum = (year) => {
    let mat = Math.random() * 100000
    let matric = `${year}${mat.toFixed}`
    return matric
}

let chaseMatricNum = generateMatricNum(2025)
let romMstricNum = generateMatricNum(2025)
console.log(chaseMatricNum,romMstricNum);

let arr = [1, 2, 3, 4];
console.log(arr.indexOf(3))