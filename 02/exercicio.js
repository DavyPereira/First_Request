const input = document.getElementById ("caixa")
const button = document. getElementById ("botao")

async function request(dados) {
try { 
  const resultado = await fetch (" https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {"Content-Type": "apllication/json"},
    body: JSON.stringify(dados)
} )

const resposta = await resultado.json() 
  console.log("valor digitado:", resposta)

} catch (error) {
  console.log("deu erro", error)
  }
}

function teste () {
    const valordigitado = input.value
    console.log("valor digitado", valordigitado)
    const dados = {nome: valordigitado}
    request(dados)
}

button.addEventListener("click", teste)

