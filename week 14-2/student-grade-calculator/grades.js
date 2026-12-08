
const fs = require('fs');

// 1. Read students.json
const data = fs.readFileSync('students.json', 'utf8');

// 2. Convert JSON into JavaScript data
const students = JSON.parse(data);

// 3. Calculate average and assign grades
const results = students.map(student => {

    const total = student.scores.reduce((sum, score) => sum + score, 0);

    const average = total / student.scores.length;

    let grade;

    if (average >= 90) {
        grade = 'A';
    } else if (average >= 80) {
        grade = 'B';
    } else if (average >= 70) {
        grade = 'C';
    } else if (average >= 60) {
        grade = 'D';
    } else {
        grade = 'F';
    }

    return {
        name: student.name,
        average: average.toFixed(2),
        grade: grade
    };
});

// 4. Write results to grades.json
fs.writeFileSync('grades.json', JSON.stringify(results, null, 2));

// 5. Print formatted table
console.table(results);

console.log('Results saved to grades.json!');
