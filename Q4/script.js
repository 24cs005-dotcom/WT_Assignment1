function calculateGrade() {

    // Array to store five subject marks
    let marks = [];

    // Iteration statement
    for (let i = 1; i <= 5; i++) {

        let mark = Number(
            document.getElementById("m" + i).value
        );

        marks.push(mark);
    }

    // Calculate total
    let total = 0;

    for (let mark of marks) {
        total = total + mark;
    }

    // Calculate average
    let average = total / 5;

    // Grade variable
    let grade;

    // Selection statement
    if (average >= 90) {
        grade = "A+";
    }
    else if (average >= 80) {
        grade = "A";
    }
    else if (average >= 70) {
        grade = "B";
    }
    else if (average >= 60) {
        grade = "C";
    }
    else if (average >= 50) {
        grade = "D";
    }
    else {
        grade = "F";
    }

    // Check pass/fail
    let pass = true;

    for (let mark of marks) {

        if (mark < 40) {
            pass = false;
        }

    }

    let status;

    if (pass) {
        status = "PASS";
    }
    else {
        status = "FAIL";
    }

    // Display result
    document.getElementById("result").innerHTML =
        "<h3>Result</h3>" +
        "Total: " + total + "<br>" +
        "Average: " + average.toFixed(2) + "<br>" +
        "Grade: " + grade + "<br>" +
        "Status: " + status;
}