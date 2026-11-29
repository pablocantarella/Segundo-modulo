const numeroSecreto = 34;
let contarIntentos= 0;
let numeroIngresado= Number(prompt("ingrese un numero entre 1 y 50: "))

while (numeroIngresado !== numeroSecreto){
    if (numeroIngresado < numeroSecreto){
        alert("Intente con un número más alto")
        contarIntentos ++ ;
        
    }else{
        alert("Intente con otro numero más chico")
        contarIntentos ++;
    }
    numeroIngresado= Number(prompt(`Nueva oportunidad!! Ingrese otra vez un número: `))
    
    
}
alert("Numero encontrado")