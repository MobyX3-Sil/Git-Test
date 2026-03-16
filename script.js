function calculate(){

let type = parseInt(document.getElementById("type").value)
let pages = parseInt(document.getElementById("pages").value)

let seo = document.getElementById("seo").checked ? 100 : 0
let maintenance = document.getElementById("maintenance").checked ? 50 : 0

let total = type + (pages * 50) + seo + maintenance

document.getElementById("total").innerText = total

}

document.querySelectorAll("input,select").forEach(el=>{
el.addEventListener("change",calculate)
})

calculate()