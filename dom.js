// Creamos una función para listar los elementos.
const listar = () => {
    const items = document.querySelectorAll(".list-item");
    if(items.length === 0) {
        document.querySelector("[data-pendientes]").innerHTML = "<p>Todavía no ha agregado nada a la lista.</p>"
        return
    }
    items.forEach((item) => {
        document.querySelector("[data-pendientes]").appendChild(item);
    })

}

listar();

//creamos una función para agregar un elemento a la lista

const agregarElemento = (e) => {
    e.preventDefault();
    const value = document.querySelector("input").value;
    const newItem = document.createElement("li");
    newItem.textContent = value;
    if (document.querySelector("p") !== null) {
        document.querySelector("p").remove();
    }
    document.querySelector("[data-pendientes]").appendChild(newItem);
    document.querySelector("input").value = "";
}

const btnAgregar = document.querySelector("[data-agregar]");

btnAgregar.addEventListener("click", agregarElemento);


const cambiarModo = () => {
    document.querySelector("body").classList.toggle("bg-noche");
    document.querySelector("[data-modo]").classList.toggle("btn-noche");
    document.querySelector("[data-agregar]").classList.toggle("btn-dark");
}

document.querySelector("[data-modo]").addEventListener("click", cambiarModo);