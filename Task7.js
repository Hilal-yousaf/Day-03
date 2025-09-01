// Combining Conditions
// Write a Program to Check if a Year is a leap Year Using Multiple Conditions ( Divisible By 4 , But Not 100 Unless also Divisible by 400 ) 

function leapYear (Year) {
if ((Year  % 4 === 0 && Year % 100 !== 0) || (Year % 400 === 0))

    {
        console.log(`${Year} is a leap Year .`);
        
        
    }

    else {
        console.log(`${Year} is Not a leap Year .`);
        
    }
}

leapYear (2001) ;