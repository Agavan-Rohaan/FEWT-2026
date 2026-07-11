// 4. Display the Current Date, Time, Day, Month, and Year using the Date object. (A)
date = new Date()
document.write(date)
document.write("<br><br>")
//getDate() : returns An integer, between 1 and 31, 
// representing the day of the month for the given 
// date according to local time. Returns NaN if the date is invalid.
document.write("Date of a month : ",date.getDate())
document.write("<br>")

// getTime()
// number of milliseconds for this date since the epoch, 
// which is defined as the midnight at the beginning of 
// January 1, 1970, UTC.
document.write(date.getTime()/(1000*60*60*24)) // days
document.write("<br>")

document.write("hours : " , date.getHours() ,)
document.write("<br>")

document.write("minutes : " , date.getMinutes() ,)
document.write("<br>")

document.write("seconds : " , date.getSeconds() ,)
document.write("<br>")

//return between 0 and 6 . 0 for Sunday , 1 for Monday, 2 for Tuesday, and so on
document.write("day of week : " , date.getDay())
document.write("<br>")

// 0 for January, 1 for February, and so on
document.write("Month : " , date.getMonth() , "<br>")

document.write("year : " , date.getFullYear() , "<br>")



