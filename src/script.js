
async function carregarProdutos() {
  const res = await fetch("/produtos", {
    method: "GET",
    headers: {
      "Accept": "application/json"
    }
  });
  const produtos = await res.json();
  const lista = document.getElementById("lista-produtos");
  lista.innerHTML = "";
  produtos.forEach(p => {
    const li = document.createElement("li");
    li.textContent = `${p.id} - ${p.nome} (R$ ${p.preco.toFixed(2)})`;
    lista.appendChild(li);
  });
}

document.getElementById("form-produto").addEventListener("submit", async (e) => {
  e.preventDefault();
  const nome = document.getElementById("nome").value;
  const preco = parseFloat(document.getElementById("preco").value);

  await fetch("/produtos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ nome, preco })
  });

  document.getElementById("form-produto").reset();
  carregarProdutos();
});

carregarProdutos();