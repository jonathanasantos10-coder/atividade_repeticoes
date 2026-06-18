const nome = document.querySelector('#nome')
const idade = document.querySelector('#idade')
const sexo = document.querySelector('#sexo')
const renda = document.querySelector('#renda')
const divResult = document.querySelector('#resultado')
const formDados = document.querySelector('#form')

const pessoas = []

formDados.addEventListener('submit', (evt) => {

    evt.preventDefault()

    const nomePessoa = nome.value // agora sei que não preciso de parenteses pra capturar texo puro.
    const idadePessoa = Number(idade.value)
    const sexoPessoa = sexo.value // nem pra seletor.
    const rendaPessoa = Number(renda.value)

    pessoas.push({ //aqui o formulário bota informação no array que criei la em cima com as variáveis que eu declarei acima
        nome: nomePessoa,
        idade: idadePessoa,
        sexo: sexoPessoa,
        renda: rendaPessoa
    })
    // não esqueça de alterar aqui em baixo se for testar
    if (pessoas.length === 20){ //aqui eu faço o código só rodar quando atingir um certo número de submits
    let menores18 = 0
    let acima65 = 0
    let total = 0
    let homens = 0
    let mulheres = 0
    let somasalario = 0
    let mulheressalario = 0
    let porcentagem = 0
    // let acum = 0.0 tentativa na media de salario n¹
   // let accum = 0.0 isso aqui foi eu tentando usar a função de acumular junto da lógica do total++, mas não deu certo e acho que ainda escrevi errado
    let pessoastotais = pessoas.length // fiz um chute e deu certo, pelo menos desenvolvi um pouco do meu raciocínio
    for (let i = 0; i < pessoas.length; i++) {

        const pessoa = pessoas[i]

        if (pessoa.idade < 18) {
            menores18++
        }

        if (pessoa.idade > 65) {
            acima65++
        }

        if (pessoa.idade >= 18 && pessoa.idade < 65) {
            total++
           // accum++
        }

        if (pessoa.sexo === 'Masculino') { //estava sempre escrevend um igual só e isso me ferrou pkrl
            homens++
            somasalario += pessoa.renda
        }

        if (pessoa.sexo === 'Feminino') {
            mulheres++
        }

        if (pessoa.sexo === 'Feminino' && pessoa.renda >=1000 && pessoa.renda < 3000 ){
            mulheressalario++
        }

        if (pessoa.renda >= 2000){
            porcentagem++
        }}
        
        let media = somasalario / homens
        let porcentagemsalarial = porcentagem / pessoastotais * 100 
       
        /* como eu estava usando o chatgpt para me ajudar a aprender, eu ultimamente taquei meu código inteiro lá e ele apontou que o cálculo da média vai quebrar se não tem homens cadastrados.
       eu sei que há jeitos melhores de fazer, porém, este jeito foi o que EU consegui fazer com ajuda externa o suficiente para aprender e não copiar e colar tudo.
       em algum ponto, no futuro, eu irei conseguir pensar e entender melhor js o suficiente para fazer este código com menos linhas. um amigo fez no menos do dobro das minhas linhas, mas ele já é formado.
        */


    /* console.log(pessoas)

    console.log('Menores de 18:', menores18)

    console.log('Acima de 65:', acima65)

    console.log('Entre 18 e 64:', total)

    console.log('Homens:', homens)

    console.log('Mulheres:', mulheres)

    console.log('Total de pessoas:', pessoastotais)

    console.log('Média salarial de homens:', media)

    console.log('Mulheres com renda de 1000 até 3000', mulheressalario)

    console.log('Porcentagem salarial', porcentagemsalarial )
*/

  

    divResult.innerHTML = `Neste formulário, os dados coletados foram: <br> Pessoas menores de 18: ${menores18} <br> Pessoas acima de 65: ${acima65} <br> Pessoas entre 18 e 64: ${total} <br> Total de homens: ${homens} <br> Total de mulheres: ${mulheres} <br> Total de pessoas cadastrads: ${pessoastotais} <br> Média salarial dos homens: ${media} <br> Mulheres com renda de R$ 1000 até R$ 3000: ${mulheressalario} <br> Porcentagem salarial de ambos os sexos maiores que R$ 2000: ${porcentagemsalarial.toFixed(2)}%`

}}) // inicialmente o código estava com uns fechamentos bem dispersos, concentrei tudo aqui e ainda funcionou.