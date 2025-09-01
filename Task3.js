// Nested If-Else Statment
// Task 03 : Write a Program to Find the Largest of Three Number Using Nested If-Else Statment

function findLargest (a,b,c) {
    if ( a >= b) {
        if (a >= c) {
            console.log(`${a} is Greater`);
             }
    
    else {
        console.log(`${c} is Greater`);
    }
}

else {

    if (b >= c) {
        console.log(`${b} Is Greater`);
        
    }
    else {
        console.log(`${c} is Greater`);
         }
}
}

findLargest (3, 5, 8) ;



