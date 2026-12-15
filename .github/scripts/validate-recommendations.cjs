const fs = require('node:fs');
const file = process.argv[2];
const content = fs.readFileSync(file, 'utf8');
const recommendations = [...content.matchAll(/^### Recommendation ([1-3]): (.+)$/gm)];
const errors = [];
if (!/^## Feedback considered\n\s*\S/m.test(content) ||
    !content.split('## Feedback considered')[1]?.split('### Recommendation')[0].trim()) {
  errors.push('Describe the feedback considered before the recommendations.');
}
if (recommendations.length !== 3 || recommendations.some((item, index) => item[1] !== String(index + 1))) {
  errors.push('Expected exactly three numbered recommendation headings.');
}
const names = recommendations.map(item => item[2].trim().toLowerCase());
if (new Set(names).size !== names.length) errors.push('Recommendation names must be distinct.');
if (!content.startsWith(`# React Native component recommendations — ${file.split('/').at(-1).slice(0, 10)}`)) {
  errors.push('The document title must include the recommendation date.');
}
const sections = recommendations.map((item, index) =>
  content.slice(item.index, recommendations[index + 1]?.index ?? content.length));
if (sections.some(section => !/^- \*\*Sources:\*\*.*https?:\/\//m.test(section))) {
  errors.push('Each recommendation must include source links.');
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`Validated three sourced recommendations in ${file}`);
