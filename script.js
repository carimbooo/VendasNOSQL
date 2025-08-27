// Comunicação com o Banco de Dados - No-SQL(JSON)

fetch('dados.json').then(resposta => resposta.json() ).then(banco =>{
    console.log(banco)

    //Front End
    document.getElementById('imagem').innerHTML = banco[3].imagemProdutos.imagem10
    document.getElementById('produto').innerHTML = banco[0].produto.prod1
    document.getElementById('preco').innerHTML = "R$" + banco[2].preco.preco7
    document.getElementById('vendedor').innerHTML = banco[1].vendedor.vend4
    document.getElementById('cliente').innerHTML = banco[4].cliente.cliente13


    document.getElementById('imagem2').innerHTML = banco[3].imagemProdutos.imagem11
    document.getElementById('produto2').innerHTML = banco[0].produto.prod2
    document.getElementById('preco2').innerHTML = "R$" + banco[2].preco.preco8
    document.getElementById('vendedor2').innerHTML = banco[1].vendedor.vend5
    document.getElementById('cliente2').innerHTML = banco[4].cliente.cliente14

    document.getElementById('imagem3').innerHTML = banco[3].imagemProdutos.imagem12
    document.getElementById('produto3').innerHTML = banco[0].produto.prod3
    document.getElementById('preco3').innerHTML = "R$" + banco[2].preco.preco9
    document.getElementById('vendedor3').innerHTML = banco[1].vendedor.vend6
    document.getElementById('cliente3').innerHTML = banco[4].cliente.cliente15
})