function cadastroTelefone(ddd, numero){
    this.ddd = ddd
    this.numero = numero

    this.getDdd = function(){
        return this.ddd
    }
    this.getNum = function(){
        return this.numero
    }
    this.getTel = function(){
        return `(${this.ddd}) ${this.numero}`
    }

    this.setDdd = function(ddd){
        this.ddd = ddd
    }

    this.setNum = function(numero){
        this.numero = numero
    }
}

function cadastroEndereco(estado, cidade, rua, numeroend){
    this.estado = estado
    this.cidade = cidade
    this.rua = rua
    this.numeroend = numeroend

    this.getEstado = function(){
        return this.estado
    }
    this.getCidade = function(){
        return this.cidade
    }
    this.getRua = function(){
        return this.rua
    }
    this.getNumEnd = function(){
        return this.numeroend
    }

    this.setEstado = function(estado){
        this.estado = estado
    }
    this.setCidade = function(cidade){
        this.cidade = cidade
    }
    this.setRua = function(rua){
        this.rua = rua
    }
    this.setNumEnd = function(numeroend){
        this.numeroend = numeroend
    }
}

function Cliente(nome, telefoneCelular, email, endereco){
    this.nome = nome
    this.telefoneCelular = telefoneCelular
    this.email = email
    this.endereco = endereco;

    this.getNomeUpper = function(){
        return this.nome.toUpperCase()
    }
    this.getNomeLower = function(){
        return this.nome.toLowerCase()
    }
    this.getEmailUpper = function(){
        return this.email.toUpperCase()
    }
    this.getEmailLower = function(){
        return this.email.toLowerCase()
    }
    this.getEnderecolUpper = function(){
        return this.endereco.toUpperCase()
    }
    this.getEnderecoLower = function(){
        return this.endereco.toLowerCase()
    }

    this.setNome = function(nome){
        this.nome = nome
    }
    this.setTelefoneCelular = function(telefone){
        this.telefoneCelular = telefone
    }
    this.setEmail = function(email){
        this.email = email
    }
    this.setEndereco = function(endereco){
        this.endereco = endereco
    }



    this.reunirInfo = function(){
        return "-------------------\n" + "Informações do Cliente: \n" + this.nome + 
            "\n"+ "-------------------\n"+ "-------------------\n"
            + "Telefone: \n" 
            + "DDD: " + this.telefoneCelular.getDdd()
            + "\nNúmero: " + this.telefoneCelular.getNum()
            + "\n-------------------\n"
            + "Endereço: \n"
            + "Rua: " + this.endereco.getRua() + "\n"
            + "Número: " + this.endereco.getNumEnd() + "\n"
            + "Cidade: " + this.endereco.getCidade() + "\n"
            + "Estado: " + this.endereco.getEstado() + "\n"
            + "-------------------\n"
    }  
}

function ordenarClientes(arrayClientes){
    let copia = arrayClientes.slice()

    copia.sort(function(a, b){
        return a.nome.localeCompare(b.nome);
    })

    return copia
}


let telefone1 = new cadastroTelefone("12", "999999999")
let endereco1 = new cadastroEndereco("SP", "São Paulo", "Av. Paulista" , "999")
let cliente1 = new Cliente("Gustavo Garcia Gomes", telefone1, "teste1@gmail.com", endereco1)

let telefone2 = new cadastroTelefone("12", "999999998")
let endereco2 = new cadastroEndereco("SP", "São Paulo", "AV. Brasil", "899")
let cliente2 = new Cliente("Luiz Eduardo Berti", telefone2, "teste1@gmail.com", endereco2)

let telefone3 = new cadastroTelefone("12", "999999997")
let endereco3 = new cadastroEndereco("SP", "São Paulo", "AV. Faria Lima", "799")
let cliente3 = new Cliente("Davi Garcia Novais dos Santos", telefone3, "teste1@gmail.com", endereco3)

let lista = [cliente1, cliente2, cliente3]

let listaOrdenada = ordenarClientes(lista)

console.log("Lista de clientes ordenada: ")
for (let i = 0; i < listaOrdenada.length; i++) {
    console.log(listaOrdenada[i].nome);
}

console.log(cliente1.reunirInfo())
