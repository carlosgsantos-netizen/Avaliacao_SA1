const readline= require('readline-sync')

let MetaMensal = 10000
let nome = readline.question("informe seu nome:")
let cargo = readline.question('informe seu cargo:')
let salario = readline.questionFloat('informe seu salario base:')
let resultado = readline.questionFloat("informe o seu resultado: ")

let desempenho = (resultado/MetaMensal)*100


console.log('-------- resultado ---------')

console.log(`nome do funcionario: ${nome}`)
console.log(`cargo do funcionario: ${cargo}`)
console.log(`salario base do funcionario: ${salario}`)
console.log(`resultado do funcionario: ${resultado}`)

 if (desempenho >= 70 && desempenho <= 99){
    console.log(`seu desempenho foi satisfatorio,faltou o total de ${(resultado/MetaMensal)*100} por isso seu bonus é de 5% no salario`)
}

if (desempenho >= 100){
    console.log('seu desempenho foi exelente, bonus é de 10% no salario')
}

if (desempenho < 70){
    console.log(`seu desempeno foi insuficiente, faltou o total de ${(resultado/MetaMensal)*100}% por isso não há bonus no salario`)
} 

