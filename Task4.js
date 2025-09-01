// Switch Case
// Write a Program that uses a switch caase to determine the day of the  Week based on a number (1 to 7) and log the result to the console

function weekDays (daynum) {

    switch (daynum) {

        case 1 :
            console.log(`Monday`);
            break ;

             case 2 :
            console.log(`Tuesday`);
            break ;

             case 3 :
            console.log(`Wednesday`);
            break ;

             case 4 :
            console.log(`Thursday`);
            break ;

             case 5 :
            console.log(`Friday`);
            break ;

             case 6 :
            console.log(`Saturday`);
            break ;

             case 7 :
            console.log(`Sunday`);
            break ; 

            default :
                console.log(`Invalid Number`) 
                
            
    }
} ;

weekDays (6)