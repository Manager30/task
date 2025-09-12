

// OOP - OBJECT ORIENTED PROGRAMMING
// MVC - MODEL VIEW CONTROLLER
//API - APPLICATION PROGRAMMING INTERFACE




// MODE - INFORMATION OR DATA
// VIEW - PAGES
// CONTROLLER - FUNCTIONS OR LOGICS

// PLANNING TODO APP

// VIEWS - DASHBOARD - ADD TODO - LIST TODO
// CONTROLLEE - addTodo, editTodo, saveTodo, deleteTodo
// MODEL - TITLE, DESCRIBTION, STATUS, DATE, 

// PLANNING BANK APP

// VIEWS - SIGN, SIGN UP, DASHBOARD, TRANFER PAGE, HISTORY, SETTINGS, BILLS
// CONTROLLER - LOGIN, LOGOUT, SIGNUP, TRANFER, BUY AIRTIME, CHECK HISTORY, PRINT NRECIEPT

//PLANNING FOR E-COMMERCE

//VIEWS - BUYING, SELLING, PRODUCTS DISPLAY
// CONTROLLER -ADD TO CART, CHECKOUT, LOGIN, LOGOUT
//MODEL - DATA OF USER


// API - Application Programming Interface

// endpoint - uri


// let api = fetch(endpoint).then((response)=>{
    //     response.json().then((data)=>{
        //             console.log(data);
        
        //     })
        // })
        
        // console.log(api);
        
        
        // async
        
//    let endpoint = 'https://api.openweathermap.org/data/2.5/weather?q=ogbomosho&appid=705303948810324980db093f63a51039'
// let weather = fetch(endpoint).then((response) => {
//     response.json().then((api) => {
//         console.log(api);
        
//     })
// })


// let api = fetch(endpoint).then((response) => {
//     response.json().then((jek) => {
//         console.log(jek);
        
//     })
// })
// console.log(api);


// console.log(weather);


// let mid = fetch.apply(endpoint).then((response) => {
//     response.json().then((wik) => {
//         console.log(wik);
        
//     })
// })

// let weather = fetch(endpoint).then((response) => {
//     response.json().then((api) => {
//         console.log(api);
        
//     })
// })

// function fethWeather() {
//     const endpoint = 'https://api.openweathermap.org/data/2.5/weather?q=ogbomosho&appid=705303948810324980db093f63a51039'
//     fetch(endpoint).then((response) => {
//         response.json().then((data) => {
//             console.log(data);
//             document.getElementById('display').textContent = JSON.stringify(data, null, 2)
//         })
        
//     })
// }
// console.log(endpoint);

// let endpoint = 'https://jsonplaceholder.typicode.com/users'

// let weather = fetch(endpoint).then((response) => {
//     response.json().then((data) => {
//         console.log(data);
        
//     })
// })
// console.log(weather);


// const endpoints = 'https://api.github.com/users'

// let api = fetch(endpoints).then((response) => {
//     response.json().then((git) => {
//         console.log(git);
        
//     })
// })
// console.log(endpoints);




// function AppendValue() {
    // const name = document.getElementById('name').value
    // const email = document.getElementById('email').value
    // const username = document.getElementById('username').value
    // console.log(name,email,username);
    
    
    let endpoint = 'https://jsonplaceholder.typicode.com/users'
    
    
    let users


fetch(endpoint).then((response) => {
    response.json().then((data) => {
        console.log(data);
        data.map((user)=>{
            document.getElementById('api').innerHTML += `
                    <tr>
              <td>${user.name}</td>
              <td>${user.email}</td>
              <td>${user.username}</td>
              <td>${user.phone}</td>
            </tr>
            `
        })
    })
})


// const endpoints = 'https://api.github.com/users'

// let api = fetch(endpoints).then((response) => {
//     response.json().then((git) => {
//         console.log(git);
        
//     })
// })
// console.log(api);

// document.getElementById('api').innerHTML = ''