/*ATIVIDADE 01
for(let i = 1; i <= 10; i+1){
    console.log(i++);
 }
*/
/*ATIVIDADE 02
let num1 = Number(prompt("Digite um número para ver sua tabuada: "))
for(i=1; i<=10;i++){
    console.log(num1 * i)
}
*/
//O sistema começa e 1, enquanto o I não for maior ou igual a 10, ele incrementa mais 1/ i++(i mais ele mesmo)

    //I começa em 1, condicional e o iterador/Incrementador

/*ATIVIDADE 03
let N = Number(prompt("Digite um número: "))
let i = 1;
let soma = 0;
    while(i <= N){
    soma += i
    i++
}
    console.log(soma);
*/
//Intermediário//

/*ATIVIDADE 01

let inicio = 1;
while(inicio <= 50){
    (inicio%2 == 0)
    console.log(inicio)
}
*/

/*ATIVIDADE 02

let valor = Math.floor(Math.random()*100)+1;
let chute = ""
while(chute != valor){
    let chute = parseInt(prompt("Digite seu chute: "))
    if(chute<valor){
        console.log("O número é maior do que o escolhido")
    }
    else if(chute>valor) {
        console.log("O número é menor do que o escolhido")
    }
    else {
        alert("Você acertou! O número é o: " + valor);
        
    }
    
}
*/

/*ATIVIDADE 03

let num = Number(prompt("Digite um número: "))
let sub = 0;
let i = 1;

while(num >= 0){
    console.log(num);
    num--
}
*/
/*ATIVIDADE 04
let senha = "1234"
let senhaDigitada =" ";

while (senhaDigitada !== senha){ 
    senhaDigitada = prompt("Digite sua senha: ")
}
if (senhaDigitada !== senha){
    console.log1("Senha incorreta")
}
alert("Senha correta")
*/

/*ATIVIDADE 05

let soma = 0;

let valor = Number(prompt("Digite um número ou 0 ara parar: "))
while(valor !== 0){
    soma += valor; // soma = soma + valor
    valor = Number(prompt("Digite um números ou 0 para parar: "))
    console.log("Total da soma: " + soma)
}
    */

/*ATIVIDADE 06
let somaValores = 0;
for(let i=1; i<=3; i++){
    let valor = Number(prompt(`Digite o ${i}º números`))
    somaValores += valor; // somaValores = somaValores + valor
}
let media = somaValores / 3
console.log("A média é " + media); */