const log = document.getElementById('log')
const pass = document.getElementById('pass')
const body = document.getElementsByTagName('body')
body.onclick = () =>{
if(log.value == ' '){
   log.setAttribute('value','login')
}
}

log.onclick = () =>{
   log.setAttribute('value' , '' )
}
pass.onclick = () =>{
   pass.setAttribute('value' , '' )
}

