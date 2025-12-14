const day = document.querySelector("#day")
const month = document.querySelector("#month")
const year = document.querySelector("#year")
const hour = document.querySelector("#hour")
const minutes = document.querySelector("#minutes")
const secounds= document.querySelector("#secounds")
const AmPm= document.querySelector("#AmPm")


let Bill = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", ":December:"]

const clock = ()=>{
    let datetime = new Date()
    day.textContent= datetime.getDate()
    month.textContent = Bill[datetime.getMonth()]
    year.textContent = datetime.getFullYear() 
    hour.textContent = datetime.getHours()+":"
    minutes.textContent = datetime.getMinutes()+":"
    secounds.textContent = datetime.getSeconds()+":"
    // AmPm.textContent = datetime.get
    datetime.getSeconds() < 10 ? secounds.textContent = `0${datetime.getSeconds()}`: secounds.textContent = datetime.getSeconds()
  

    if(datetime. getHours() % 12 < 10){
hour.textContent = `0$(datetime.getHours() % 12}:`
}
else{

hour.textContent = datetime.getHours()+":"
}
    

if(hour > 12){
    AmPm.textContent = "Am"
}else{
    AmPm.textContent = "Pm"
}

}
 


setInterval(clock)

