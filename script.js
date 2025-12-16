const students = [
  { name: "Ahmed", math: 85, english: 90, science: 80 },
  { name: "Fatima", math: 95, english: 92, science: 98 },
  { name: "Omar", math: 70, english: 65, science: 72 },
  { name: "Mona", math: 55, english: 50, science: 48 },
  { name: "Youssef", math: 88, english: 85, science: 90 },
  { name: "Layla", math: 78, english: 80, science: 75 },
  { name: "Karim", math: null, english: 70, science: 65 }, 
];

console.log("=== CLASSROOM GRADES ANALYSIS ===\n");

let totalMath = 0;
let totalEnglish = 0;
let totalScience = 0;
let countA = 0;
let countB = 0;
let countC = 0;
let countD = 0;

let topStudent = null;
let lowestStudent = null;
let highestAverage = -1;
let lowestAverage = 101;

for (let i = 0; i < students.length; i++) {
  let student = students[i];
  let math = student.math;
  let english = student.english;
  let science = student.science;
  
  if (math === null || math === undefined) {
    console.log(`⚠️ Warning: ${student.name} has missing Math score. Treating as 0.`);
    math = 0;
  }
  if (english === null || english === undefined) {
    console.log(`⚠️ Warning: ${student.name} has missing English score. Treating as 0.`);
    english = 0;
  }
  if (science === null || science === undefined) {
    console.log(`⚠️ Warning: ${student.name} has missing Science score. Treating as 0.`);
    science = 0;
  }
  
  let total = math + english + science;//el total subjs
  let average = total / 3;
  let roundedAverage = Math.round(average * 100) / 100; 
  
  let grade = "";//Gpa
  if (roundedAverage >= 90) {
    grade = "A";
    countA++;
  } else if (roundedAverage >= 75) {
    grade = "B";
    countB++;
  } else if (roundedAverage >= 60) {
    grade = "C";
    countC++;
  } else {
    grade = "D";
    countD++;
  }
  
  student.passed = roundedAverage >= 60;
  
  student.total = total;
  student.average = roundedAverage;
  student.grade = grade;
  
  console.log(`Name: ${student.name} | Total: ${total} | Average: ${roundedAverage.toFixed(2)} | Grade: ${grade}`);

  if (grade === "D") {
    console.log(`⚠️ Warning: ${student.name} needs improvement!`);
  }
  
  totalMath += math;
  totalEnglish += english;
  totalScience += science;
  
  if (roundedAverage > highestAverage) {
    highestAverage = roundedAverage;
    topStudent = student.name;
  }
  //least one
  if (roundedAverage < lowestAverage) {
    lowestAverage = roundedAverage;
    lowestStudent = student.name;
  }
}
// el user interface
console.log("\n=== CLASS STATISTICS ===");
console.log(`\n🏆 Top Student: ${topStudent} with average ${highestAverage.toFixed(2)}`);
console.log(`📉 Lowest Student: ${lowestStudent} with average ${lowestAverage.toFixed(2)}`);

console.log("\n--- Subject Averages ---");
let classAvgMath = totalMath / students.length;
let classAvgEnglish = totalEnglish / students.length;
let classAvgScience = totalScience / students.length;

console.log(`Average Math Score: ${classAvgMath.toFixed(2)}`);
console.log(`Average English Score: ${classAvgEnglish.toFixed(2)}`);
console.log(`Average Science Score: ${classAvgScience.toFixed(2)}`);

console.log("\n--- Grade Distribution ---");
console.log(`Students with Grade A: ${countA}`);
console.log(`Students with Grade B: ${countB}`);
console.log(`Students with Grade C: ${countC}`);
console.log(`Students with Grade D: ${countD}`);

console.log("\n--- Pass/Fail Summary ---");
let passedCount = 0;
let failedCount = 0;

for (let i = 0; i < students.length; i++) {
  if (students[i].passed) {
    passedCount++;
  } else {
    failedCount++;
  }
}

console.log(`Passed (≥60): ${passedCount} students`);
console.log(`Failed (<60): ${failedCount} students`);

console.log("\n=== END OF REPORT ===");