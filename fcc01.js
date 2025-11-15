//fcc challenge 11/14/25
//its the weekend? if not, return how many days until the weekend

function daysUntilWeekend(date){
    let currentDate = new Date(date);
    let countDown = 6 - currentDate.getUTCDate();
    if (countDown == 6 || countDown == 0 ){
        return `It's the weekend!`
    } else if (countDown == 1){
        return `1 day until the weekend.`
    } else{
        return `${countDown} days until the weekend.`
    }

};

