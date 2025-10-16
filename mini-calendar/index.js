const monthele=document.getElementById("month-name");
const dayele=document.getElementById("day-name");
const dateele=document.getElementById("date-number");
const yearele=document.getElementById("year");

const date=new Date();
const month=date.getMonth()
monthele.innerText=date.toLocaleString("en",{month:"long"})
dayele.innerText=date.toLocaleString("en",{weekday:"long"})
dateele.innerText=date.getDate()
yearele.innerText=date.getFullYear()
