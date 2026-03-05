function carregar() { 
    let msg = document.getElementById('msg') //criando variavel com base no id criado no HTML (aqui parece as horas na tela)
    let img = document.getElementById('imagem') //criando variavel com base no id criado no HTML (aqui muda o background na tela)
    let data = new Date() //criando variavel 
    let hora = data.getHours() //criando variavel  e pegando o horario do sistema
    msg.innerHTML = `agora são ${hora} horas` // mostrando na tela o resultado da variavel hora
    if (hora >= 0 && hora < 12){ // criando uma verificaçao 
        //bom dia 
        img.src = 'fotomanha.png'
        document.body.style.background = '#e2cd9f' // mudar o background sempre que mudar o horario com base no if 
    } else if (hora >= 12 && hora < 18 ){ // dando continuidade na verificaçao 
        // boa tarde
        img.src = 'fototarde.png'
        document.body.style.background = '#b9846f' // mudar o background sempre que mudar o horario com base no if 
    }else {
        //boa noite
        img.src = 'fotonoite.png'
        document.body.style.background = '#515154' // mudar o background sempre que mudar o horario com base no if 
    }
}

