
// document.addEventListener('DOMContentLoaded',function() {
//     const taskInput = document.getElementById('taskInput');
//     const addTaskBtn = document.getElementById('addTaskBtn');
//     const taskList = document.getElementById('taskList');
// })
// loadTasks();

// addTaskBtn.addEventListener('click', addTask);
// taskInput.addEventListener('keypress', function(e) {
//     if (e.key === 'Enter') addTask();
// })
// function addTask() {
//     const taskText = taskInput.value.trim();
//     if (taskText === '') return;

//     const task = {
//         id: Date.now(),
//         text:taskText,
//         completed:false
//     };

//     let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
//     tasks.push(task)
// }
// let   newDate = "Date"
// console.log(newDate);


let list = []

const getMatricNum = (Year) => {
        let amt = Math.random() * 10000000
        let matric = `${Year}${amt.toFixed()}`
        return matric
    }

function inputButton() {
    let name = document.getElementById('users').value
    let email = document.getAnimations('email').value
    let date = document.getElementById('date').value
    let password = document.getElementById('password').value
    // let matric = document.getElementById('matric').value
    console.log(name, email, date, password)

   let matric = getMatricNum(date)

    let student = {
        name:name,
        email:email,
        date:date,
        password:password,
        matric: matric,
    }

    console.log(student);

    document.getElementById('body').innerHTML = ''
    
    list.push(student)
    console.log(list);

    list.map((eachItem, index)=>{
        document.getElementById('body').innerHTML = ` <tr>
        <td>${eachItem.name}</td>
        <td>${eachItem.date}</td>
        <td>${eachItem.password}</td>      
        <td>${eachItem.matric}</td>
        <td class="action-buttons">
               <button onclick="editActivity(${eachItem,index})">Edit</button>
                    </td>
        
        </tr>
        
        `

    })

    // const getMatricNum = (Year) => {
    //     let amt = Math.random() * 10000000
    //     let matric = `${Year}${amt.toFixed()}`
    //     return matric
    // }
    // console.log(getMatricNum);

    let CodifyMatricNum = getMatricNum(2025);
    let ManagerMatricNum = getMatricNum(2025);
    let FeranzyMatricNum = getMatricNum(2025);

    console.log(CodifyMatricNum,ManagerMatricNum, FeranzyMatricNum);
    
    
}

