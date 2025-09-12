

let endpoint = 'https://jsonplaceholder.typicode.com/users'

let login 

fetch(endpoint).then((response) => {
    response.json().then((data) => {
        console.log(data);
        data.map((login) => {
         console.log(login);

            document.getElementById('api').innerHTML += `
            <tr>
              <td>${login.name}</td>
              <td>${login.email}</td>
              <td>${login.username}</td>
              <td>${login.phone}</td>
            </tr>
            `
        })
    })
})


let tornaldo = undefined 
const happiness = 100000


if (happiness === 10000) {
    console.log(true);
    
}





// let endpoints = 'https://api.github.com/users '

// let users 

// fetch(endpoints).then((response) => {
//     response.json().then((data) => {
//         console.log(data);
//         data.map((user) => {
//             console.log(user);
//             document.getElementById('api').innerHTML += `
//             <tr>
//               <td>${user.name}</td>
//               <td>${user.email}</td>
//               <td>${user.username}</td>
//               <td>${user.phone}</td>
//             </tr>
//             `
//         })
        
//     })
// })
// console.log(endpoints);

