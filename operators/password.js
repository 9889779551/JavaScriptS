let student = {
    name: "Rahul Kumar",
    rollNo: 101,
    class: "10th",
    marks: [78, 85, 67, 90, 88] // 5 subjects
};

// Function to calculate total marks
function calculateTotal(marks) {
    let total = 0;
    for (let i = 0; i < marks.length; i++) {
        total += marks[i];
    }
    return total;
}

// Function to calculate percentage
function calculatePercentage(total, subjects) {
    return (total / (subjects * 100)) * 100;
}

// Function to find grade
function calculateGrade(percentage) {
    let grade;

    if (percentage >= 90) {
        grade = "A+";
    } else if (percentage >= 80) {
        grade = "A";
    } else if (percentage >= 70) {
        grade = "B";
    } else if (percentage >= 60) {
        grade = "C";
    } else if (percentage >= 40) {
        grade = "D";
    } else {
        grade = "F";
    }

    return grade;
}

