const fs = require('fs/promises');
const path = require('path');
const inputPath = path.join(__dirname, 'students.json');
const outputPath = path.join(__dirname, 'grades.json');

function getLetterGrade(average) {
  if (average >= 90) return 'A';
  if (average >= 80) return 'B';
  if (average >= 70) return 'C';
  if (average >= 60) return 'D';
  return 'F';
}

async function main() {
  try {
    const students = JSON.parse(await fs.readFile(inputPath, 'utf8'));
    const results = students.map(student => {
      const average = Number((student.scores.reduce((sum, score) => sum + score, 0) / student.scores.length).toFixed(1));
      return { name: student.name, average, grade: getLetterGrade(average) };
    });
    await fs.writeFile(outputPath, `${JSON.stringify(results, null, 2)}\n`, 'utf8');
    console.table(results);
    console.log(`Saved ${results.length} student results to grades.json`);
  } catch (error) {
    console.error(`Grade calculation failed: ${error.message}`);
    process.exitCode = 1;
  }
}
main();
