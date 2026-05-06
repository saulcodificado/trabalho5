1)








































2)
function calcularDesconto(valor){
    if (valor < 100 ){
        return 0.0
    }
    else if (valor >= 100 && valor < 500){
        return valor * 5/100
    }
    else if (valor >= 500 && valor < 1000 ){ 
        return valor * 10/100
    }
    else{
        return valor* 15/100
    }
}
function valorFinal(valor){
    let desconto = calcularDesconto(valor)
    return valor - desconto
}
let compras = [80.00.toFixed(2), 250.00.toFixed(2), 750.00.toFixed(2), 1500.00.toFixed(2)]
for ( let i = 0; i < compras.length; i++){
    let valor = parseFloat(compras[i]).toFixed(2)
    let desconto = parseFloat(calcularDesconto(valor)).toFixed(2)
    let total = parseFloat(valorFinal(valor)).toFixed(2)
    console.log(`Compra: ${valor} | Desconto: ${desconto}  | Total a pagar: ${total}`)
}







