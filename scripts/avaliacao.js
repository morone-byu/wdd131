let contador = Number(localStorage.getItem("avaliacoes")) || 0;
contador++;
localStorage.setItem("avaliacoes", contador);
document.querySelector("#contador").textContent = contador;

document.querySelector("#ano-atual").textContent = new Date().getFullYear();
document.querySelector("#ultima-modificacao").textContent = `Última modificação: ${document.lastModified}`;
