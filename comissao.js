function calcularComissao(vendasMes){
	if(vendasMes < 1000){
		return vendasMes * 0.02
		 
	}else if(vendasMes >= 1000 && vendasMes < 5000){
		return vendasMes * 0.05
	}else{
		return vendasMes * 0.08
	}
}

function validarValor(v){
	return typeof v === 'number' && !Number.isNaN(v)
}
const nomeVendedor = 'João'
const vendasMes = 2500


console.log('Vendedor: ', nomeVendedor)
console.log('Vendas: R$', vendasMes.toFixed(1))
console.log('Comissão: R$', calcularComissao(vendasMes))
