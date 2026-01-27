// Function to Calculate Total Marks

function calculateTotal(marks) {
    let total = 0;

    for (let i = 0; i < marks.length; i++) {
        total += marks[i];
    }

    return total;
}

// Function to Calculate Percentage

function calculatePercentage(total, numberOfSubjects) {
    return (total / (numberOfSubjects * 100)) * 100;
}
// Function to Determine Pass or Fail

function checkResult(marks) {
    for (let i = 0; i < marks.length; i++) {
        if (marks[i] < 40) {
            return "Fail";
        }
    }
    return "Pass";
}

// Function to Calculate Grade

function calculateGrade(percentage) {
    if (percentage >= 90) {
        return "A+";
    } else if (percentage >= 80) {
        return "A";
    } else if (percentage >= 70) {
        return "B";
    } else if (percentage >= 60) {
        return "C";
    } else if (percentage >= 40) {
        return "D";
    } else {
        return "F";
    }
}

// Function to Display Student Result

function displayResult(studentName, marks) {
    let total = calculateTotal(marks);
    let percentage = calculatePercentage(total, marks.length);
    let result = checkResult(marks);
    let grade = calculateGrade(percentage);

    console.log("Student Name: " + studentName);
    console.log("Marks: " + marks.join(", "));
    console.log("Total Marks: " + total);
    console.log("Percentage: " + percentage.toFixed(2) + "%");
    console.log("Result: " + result);
    console.log("Grade: " + grade);
    console.log("-----------------------------");
}

// Calling the Function

displayResult("Rahul", [78, 85, 69, 90, 88]);
displayResult("Anita", [55, 60, 58, 62, 65]);
displayResult("Karan", [35, 40, 30, 45, 50]);



 // function example
 function mango()
 {
    console.log("mango is sweet");
    console.log("mango are sour");
 }
 mango()


 function fruitname(price,quantity){
    console.log("sub total:",price*quantity);
    return price * quantity;
 }
 fruitname(300,25)