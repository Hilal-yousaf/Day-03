// Task 02 : Write a Program to check if a person eligible to vote (Age 18) and loge the result to the console

function checkVoteEligibile(age) {
  if (age >= 18) {
    console.log(`You are Eligible to Vote .`);
  } else {
    console.log(`You are Not Eligible to Vote `);
  }
}

checkVoteEligibile(19);
