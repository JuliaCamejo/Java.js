const prompt = require("prompt-sync")();
 
 function nomeEidade(){ 
  
    let nome= (prompt("Insira seu nome:"));
    console.log("olá," + nome)
    let idade= (Number(prompt("insira sua idade:")));

    
    if(idade >=18){
        console.log("é maior de idade")
    }
    else{ 
        console.log("é menor de idade")
    }
 }

 nomeEidade();