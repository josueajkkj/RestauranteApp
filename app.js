let menu = [
    { nombre: "Arroz con pollo", precio: 12, stock: 5 },
    { nombre: "Lomo saltado", precio: 18, stock: 3 },
    { nombre: "Sopa", precio: 8, stock: 10 },
    { nombre: "ceviche", precio: 10, stock: 4 },
    { nombre: "Chaufa", precio: 15, stock: 6 }
];


function renderMenu() {
    const output = document.getElementById("output");
    output.innerHTML = "";

    let html = "<table><tr><th>Nombre</th><th>Precio</th><th>Stock</th></tr>";

    for (let i = 0; i < menu.length; i++) {
        const plato = menu[i];
        html += <tr><td>${plato.nombre}</td><td>${plato.precio}</td><td>${plato.stock}</td></tr>;
    }

    html += "</table>";
    output.innerHTML = html;
    contarPlatos();
}

function agregarPlatoDemo() {
    const nuevoPlato = { nombre: "Pollo a la brasa", precio: 20, stock: 4 };
    menu.push(nuevoPlato);
    const nuevoPlato1 = { nombre: "Anticuchos", precio: 30, stock: 5 };
    menu.push(nuevoPlato1);

}
function contarPlatos() {
    const output2 = document.getElementById("output2");
    let html2 = "-----------";
    html2 += "total de platos: " + menu.length;
    html2 += "---------";
    output2.innerHTML = html2;


}


//boton mostrar
document.getElementById("btnMostrar").addEventListener("click", () => {
    renderMenu();
});
//boton mostrar

document.getElementById("btnAgregar").addEventListener("click", () => {
    agregarPlatoDemo();
    renderMenu();
});