
let list = [];

window.onload = function() {
    storedData = localStorage.getItem("students")
    if (storedData) {
        students = JSON.parse(storedData)
        displayStudent()
        
    }
}
function generateMatricNum(year) {
    let rand = Math.random() * 100000
    let matric = `${year}${rand.toFixed(0)}`
    return matric
}

function calculateResult(score) {
    if (score >= 70)  {
        console.log("Excellent");
        return "A"        
    } else if (score >= 60) {
        console.log("very good");
        return "B"
    } else if (score >= 50) {
        console.log("good");
        return "C"
    } else if (score >= 40) {
        console.log("fair");
        return "D"
    } else if (score >= 30) {
        console.log("poor");
        return "E"
    } else if (score >= 20) {
        console.log("very poor ");
        return "F"
    }
    
}

function addStudennt() {
    let name = document.getElementById("studentName").value;
    let score = document.getElementById("score").value;

    if (name === "" || isNaN(score)) {
        alert("please fill this field correctly")
        return;
        
    }
    let year = new Date().getFullYear() 
    let matric = generateMatricNum(year);
    let grade = calculateResult(score)

    let students = {
        name:name,
        score:score,
        grade:grade,
        matric:matric,
    }

    students.push(students)
}