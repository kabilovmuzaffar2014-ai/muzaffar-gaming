alert("boshlash")

let item = prompt('color')

if (item === 'red') {
    alert("toxta")
}
if (item === 'yelow') {
    alert("tayorlan")
}
if (item === 'green') {
    alert("yol ochiq")
}

alert('boshlash')
let age = prompt('yoshingizni kiriting')

if (age<=18) {
    alert('juda yosh')
}else if (age>=18) {
    let item = confirm('ishonching komili')
    alert(item)
}


alert('boshlash')
let hp = prompt('hp > 50? (true/false)')
if (hp === "true") {
    alert("xujum")
} else if (hp === "false") {
    let heal = confirm("hospotion ichamizmi?")
    
    if (heal) {
        alert("dori ichamiz")
    } else {
        alert("qochamiz")
    }
}



alert('boshlash')
let isRainnig = prompt('isRainig ?')
alert(isRainnig)
if('true'){
    alert('soyabon ol')
}
else('false')
    let temp = prompt('temp>20 ?')
if('false'){
    alert('kurtka')
}
else('true')
alert('futbolka')