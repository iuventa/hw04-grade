// grade.js - grade for a score from 0 to 100
const score = 91;
let grade;
let isPassed;
if (score >= 91) {
  grade = "A";
}
else if (score >= 81) {
  grade = "B";
}
else if (score >= 71) {
  grade = "C";
}
else if (score >= 61) {
  grade = "D";
}
else if (score >= 51) {
  grade = "E";
}
else  {
  grade = "F";
}
console.log(score >= 51 ? "Passed" : "Not Passed");

// შეფასების ასოზე switch-ით დაბეჭდე მოკლე შეტყობინება, ყველა case-ში break-ით და default-ით.
// ანუ A - ფრიადი, B - ძალიან კარგი, C - კარგი, D - საშუალო, E - ცუდი, F - წასულია შენი საქმე, 
let msg = "გამოცდა ";
switch(grade){
    case "A":
        msg += "ჩააბარე ფრიადზე";
        break;
    case "B":
        msg += "ჩააბარე ძალიან კარგად";
        break;
    case "C":
        msg += "ჩააბარე კარგად";
        break;
    case "D":
        msg += "ჩააბარე საშუალოდ";
        break;
    case "E":
        msg += "ჩააბარე, მაგრამ ცუდად";
        break;
    case "F":
        msg += "ვერ ჩააბარე. წასულია შენი საქმე";
        break;
    default: msg = "ასეთი შეფასება არ არსებობს";
}
console.log(msg);

