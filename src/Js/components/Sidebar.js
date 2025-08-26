
//Funcion que agrega el sidebar en la vista correspondiente
export function paintSidebar() {
    fetch('../Pages/components/sidebar.html')
    .then(Response =>Response.text())
    .then(html=> {
        document.getElementById("sidebar").innerHTML=html;  
    })

}
