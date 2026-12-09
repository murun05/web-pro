function average(scores) {
  const sum = scores.reduce((total, score) => total + score, 0);
  return sum / scores.length;
}

function letterGrade(avg) {
  if (avg >= 90) return 'A';
  if (avg >= 80) return 'B';
  if (avg >= 70) return 'C';
  if (avg >= 60) return 'D';
  return 'F';
}

function checkStudent(student, i) {
  const where = `Student #${i + 1}`;
  if (!student || typeof student.name !== 'string' || !student.name.trim()) {
    throw new Error(`${where} needs a "name"`);
  }
  if (!Array.isArray(student.scores) || student.scores.length === 0) {
    throw new Error(`${where} (${student.name}) needs a "scores" array`);
  }
  student.scores.forEach((score) => {
    if (typeof score !== 'number' || score < 0 || score > 100) {
      throw new Error(`${where} (${student.name}) has an invalid score: ${JSON.stringify(score)}`);
    }
  });
}

const fs = require('fs');
const path = require('path');
const input = path.resolve(process.argv[2] || path.join(__dirname, 'students.json'));
const output = path.resolve(process.argv[3] || path.join(__dirname, 'grades.json'));

try {
  const students = JSON.parse(fs.readFileSync(input, 'utf8'));
  if (!Array.isArray(students)) throw new Error('The file must contain an array of students');
  students.forEach(checkStudent);
  const results = students.map((student) => {
    const avg = average(student.scores);
    return { name: student.name, scores: student.scores, average: Math.round(avg * 100) / 100, grade: letterGrade(avg) };
  });
  fs.writeFileSync(output, JSON.stringify(results, null, 2) + '\n');
  console.log('\nStudent Grades');
  console.table(results);
  const classAverage = average(results.map((result) => result.average));
  console.log(`Class average: ${classAverage.toFixed(2)}  Saved to ${path.basename(output)}\n`);
} catch (err) {
  const reason = err.code === 'ENOENT' ? `Can't find ${path.basename(input)}` : err instanceof SyntaxError ? `${path.basename(input)} is not valid JSON` : err.message;
  console.error(`Error: ${reason}`);
  process.exitCode = 1;
}
