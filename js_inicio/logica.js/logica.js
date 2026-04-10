//declarar variaveis
let idade = 15;
let nome_sobrenome = "Miguel Brazão"
let n1 = 10;
let n2 = 5;
//declarar constante 
//const cpf = "000.000.000-000";

//Saida de dados no console 
 console.log("Olá, mundo");
 alert("Mensagem 1\na")
//document quebra linha é <br>
 document.write("Mensagem 2 <br>")
document.write("Bem-Vindo,"+nome_sobrenome);
document.write("<br>sua idade é: " +idade);
//alterar valor da variavel 
idade = 15; 
document.write("<br> Sua idade é:" + idade);
//tentando alterar valor da variavel 
cpf = "233.344.823-444"
document.write("<br>" + cpf) 
//operadores aritmeticos (matematica)
//+some | - subt | * mult | / div | % resto da divisão 
document.write("<br><br> --- Matematica --- <br>");
document.write("<br>1 + 1<br>");
document.write(1 + 1);
document.write ("<br>Soma: " + (n1 + n2));
document.write ("<br> Subtração:" + (n1 - n2));
document.write ("<br> Multiplicação:" + (n1 * n2));
document.write ("<br> Divisão:" + (n1 / n2));
document.write ("<br> Resto da divisão:" + (n1 % n2), "br");



