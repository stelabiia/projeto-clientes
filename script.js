 function adicionarCliente() {

let nome = document.getElementById("name").value

let lista = document.getElementById("listaClientes")

let item = document.createElement("li")

item.textContent = nome

lista.appendChild(item)

document.getElementById("nome").value = ""

}