// MANIPULAÇÃO DE DOM
// DOM -> Document Object Model
// html como fosse uma arvore com elementos, um galho

// Principais métodos de seleção no dom

/*
getElementById -> serve para selecionar um elemento pelo seu ID.

querySelector -> serve para selecionar o 1° elemento que corresponde a um seletor CSS

querySelectorAll -> serve para selecionar TODOS os elementos que correspondem ao seletor.
*/

// // exemplo usando getelementByID
// // o Id funciona como se fosse um cpf para uma tag (é unico)
// const titulo = document.getElementById("titulo");
//  const valor = document.getElementById("titulo").innerText


// console.log(titulo);
//  console.log(valor);

//-------------//


// const titulo = document.querySelector("#titulo"); // chamadoID ->#nome_id

// const paragrafo = document.querySelector(".paragrafo"); // chamado classes -> .nome_classe

// const tituloH2 = document.querySelector("h2"); //chamando tags -> h2

// console.log(titulo);
// console.log(paragrafo);
// console.log(tituloH2);
//-------------//

// // querySelectorAll -> geralmente usamos para listar todos os elementos que correspondem ao seletor que chamamos
// const elementos = document.querySelectorAll(".texto");
// console.log(elementos);
//-------------//

// itens.forEach((item) => {
//     item.innerText = "Alterado";
// })

// // innerHTML -> trocamos as tags

// itens.forEach((item) => {
//     item.innerText = "h3";
// })

// perdi essa parte 
//-------------//


// // EVENTOS COM JS

// // O que são eventos? Açõs do usuário (ex:envio de formulario)

// //evento de click

// const botao = document.getElementById("btn");

// botao.addEventListener("click", () => {
//     alert("Você clicou!")
// });
//-------------//

// // EVENTO DE DIGITAÇÃO ( input/ keyup)

// // evento input -> dispara sempre que digita, em tempo real.
// const campo = document.getElementById("campo")
// const resultado = document.getElementById("resultado")

// campo.addEventListener("input", () => {
//     resultado.innerText = campo.value; // resultado recebe o valor digitado em tempo real
// })
//-------------//


// // evento keyup -> dispara ao soltar a tecla

//  const campo = document.getElementById("campo")
//  const resultado = document.getElementById("resultado")

// campo. addEventListener ("keyup", () => {
//     resultado.innerText = campo.value;
//     console.log("tecla pressionada.");
// })
//-------------//

// // EVENTO DE MOUSE
// const elemento = document.getElementById("troca-cor");

// // mouseover -> quando passar o mouse por cima

// elemento.addEventListener("mouseover", () => {
//     elemento.style.backgroundColor = "#ff0000"
// })

// // mouseout -> quando o mouse sai

// elemento.addEventListener("mouseout", () => {
//     // elemento.style.backgroundColor = "#00ff00"
//     elemento.style.backgroundColor = ""; // aspas vazias é sem cor nenhua, transparente
// })


// document.addEventListener("mousemove", (evento) => {
//     console.log("Posição X:", evento.clientX, " Posição Y:", evento.clientY)

// })
//-------------//

// //EVENTO DE FORMULARIO (submit)

// const form = document.getElementById("form");

// // comportamento padrão de um formulario é recarregar a página.
// form.addEventListener("submit", (evento) => {
//     evento.preventDefault(); // impede o comportamento padrão ou impede o recarregamento da pagina

//     const nome = document.getElementById("nome").value;
//     console.log("nome: ", nome);
// })
//-------------//

// //CRIANDO ELEMENTOS NA PÁGINA
// const novoElemento = document.createElement("p"); // cria o elemento
// novoElemento.innerText = "Elemento novo criado;" // cria um texto no elemento.

// const form = document.getElementById("form")
// form.appendChild(novoElemento); //elementos adicionando um elemento filho (p) dentro do pai (form).

// const botao = document.createElement("button");
// botao.innerText = "Excluir elemento";
// form.appendChild(botao);

// botao.addEventListener("click", (e) => {
//     e.preventDefault ();
//     novoElemento.remove(); //filho

//     //apagando direto do pai
//     // form.removeChild(novoElemento) //direto do pai, um exemplo somente
// })
//-------------//

// // ADIICIONANDO ELEMENTOS EM UMA LISTA  A PARTIR DE M INPUT
// const input = document.getElementById("input"); //input
// const botao = document.getElementById("add"); //buttom
// const lista = document.getElementById("lista"); // ul

// botao.addEventListener("click", () => {
//     const valor = input.value; // pega o valor digitando na caixinha

//     const li = document.createElement("li");
//     li.innerText = valor;

//     lista.appendChild(li);

//     input.value = "";


// })


// desafio prof:
let numero = 0;
const contador= document.getElementById("contador");
const botao = document.getElementById("botao");

botao.addEventListener("click", () => {
    numero++;
    contador.innerText = numero;

    
})