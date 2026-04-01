const sentence="The accountant who was working on tax matters has been nominated for an award for his outstanding performance in the field of finance.";

const exists= sentence.includes("nominated");

const inexistent= sentence.includes("programming");

console.log(exists);
console.log(inexistent);