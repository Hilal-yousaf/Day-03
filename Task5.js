// Write a Program that uses a Switch case to assign a grade (A, B, C, D, F) based on a Score and log the Grade to the Console

function assignagrade(score) {
  let grade;

  switch (true) {
    case (score >= 90) :
      grade = "A";

      break;

    case (score >= 80) :
      grade = "B";

      break;

    case (score >= 75) :
      grade = "C";

      break;

    case (score >= 60) :
      grade = "D";

      break;

    default:
      grade = "F";
  }

      console.log(`Your Grade is ${grade}`);
  
}

assignagrade(90);
