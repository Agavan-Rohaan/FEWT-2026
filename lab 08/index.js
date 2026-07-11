h1 = document.getElementById('myH1')
//now h1 is an object
function change() {
    h1.style.color = "red"
}
h1.addEventListener('click' , change)