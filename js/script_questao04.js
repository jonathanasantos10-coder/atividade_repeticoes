//PEGAR ELEMENTOS DO DOM
const nome = document.querySelector('#nome')
const idade = document.querySelector('#idade')
const sexo = document.querySelector('#sexo')
const btnSubmit = document.querySelector('#submit')
// const divResultado = document.querySelector('#div-resultado')
const renda = document.querySelector('#renda')

const pessoas = [];
// const resultado  = document.querySelector('#resultado') 

btnSubmit.addEventListener("submit", (evt) => {
evt.preventDefault();

pessoas.push({nome, idade, sexo, renda});


let menores18 = 0;
let acima65 = 0;
let entre  = 0;
let homens = 0;
let mulheres = 0;

for (let i = 0; 1 < pessoas.length; i++){

    if (pessoas.idade < 18){
        menores18++
        console.log(menores18)
    }
}

})

