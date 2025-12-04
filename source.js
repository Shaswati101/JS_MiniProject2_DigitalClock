const clock = document.getElementById("clock")
const current_date = document.getElementById("date")

setInterval(function(){
    let date = new Date()
    clock.innerHTML = date.toLocaleTimeString()
    current_date.innerHTML = date.toLocaleDateString('en-US', {weekday:'short', day:'numeric', month:'long', year:'numeric'})
}, 1000)