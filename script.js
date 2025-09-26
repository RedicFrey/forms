function mascara_cep(){ 
    let cep_formatado = document.getElementById("cep").value

    if(cep_formatado[2] != "." && cep_formatado[2] != undefined){
        document.getElementById("cep").value =cep_formatado.slice(0,2) + "." + cep_formatado[2]
    }
        
    if(cep_formatado[6] != "-" && cep_formatado[6] != undefined){
        document.getElementById("cep").value =cep_formatado.slice(0,6) + "-" + cep_formatado[6]
    }
}

function mascara_cpf(){
    let cpf_formatado = document.getElementById("cpf").value

    if(cpf_formatado[3] != "." && cpf_formatado[3] != undefined){
        document.getElementById("cpf").value =cpf_formatado.slice(0,3) + "." + cpf_formatado[3]
    }

    if(cpf_formatado[7] != "." && cpf_formatado[7] != undefined){
        document.getElementById("cpf").value =cpf_formatado.slice(0,7) + "." + cpf_formatado[7]
    }

    if(cpf_formatado[11] != "-" && cpf_formatado[11] != undefined){
        document.getElementById("cpf").value =cpf_formatado.slice(0,11) + "-" + cpf_formatado[11]
    }
}

function mascara_tel(){
    let tel_formatado = document.getElementById("tel").value

    if(tel_formatado[0] != "(" && tel_formatado[0] != undefined){
        document.getElementById("tel").value =tel_formatado.slice(0,0) + "(" + tel_formatado[0]
    }

    if(tel_formatado[3] != ")" && tel_formatado[3] != undefined){
        document.getElementById("tel").value =tel_formatado.slice(0,3) + ")" + " " + tel_formatado[3] + " "
    }

    if(tel_formatado[11] != "-" && tel_formatado[11] != undefined){
        document.getElementById("tel").value =tel_formatado.slice(0,11) + "-" + tel_formatado[11]
    }
}

function mascara_cnpj(){
    let cnpj_formatado = document.getElementById("cnpj").value
    
    if(cnpj_formatado[2] != "." && cnpj_formatado[2] != undefined){
        document.getElementById("cnpj").value =cnpj_formatado.slice(0,2) + "." + cnpj_formatado[2]
    }

    if(cnpj_formatado[6] != "." && cnpj_formatado[6] != undefined){
        document.getElementById("cnpj").value =cnpj_formatado.slice(0,6) + "." + cnpj_formatado[6]
    }

    if(cnpj_formatado[10] != "/" && cnpj_formatado[10] != undefined){
        document.getElementById("cnpj").value =cnpj_formatado.slice(0,10) + "/" + cnpj_formatado[10]
    }

    if(cnpj_formatado[15] != "-" && cnpj_formatado[15] != undefined){
        document.getElementById("cnpj").value =cnpj_formatado.slice(0,15) + "-" + cnpj_formatado[15]
    }
}

function mascara_cod(){
    let cod_formatado = document.getElementById("cod").value
    
    if(cod_formatado[2] != "_" && cod_formatado[2] != undefined){
        document.getElementById("cod").value =cod_formatado.slice(0,2) + "_" + cod_formatado[2]
    }

    if(cod_formatado[5] != "/" && cod_formatado[5] != undefined){
        document.getElementById("cod").value =cod_formatado.slice(0,5) + "//" + cod_formatado[5]
    }

    if(cod_formatado[10] != "-" && cod_formatado[10] != undefined){
        document.getElementById("cod").value =cod_formatado.slice(0,10) + "-" + cod_formatado[10]
    }

    if(cod_formatado[14] != "." && cod_formatado[14] != undefined){
        document.getElementById("cod").value =cod_formatado.slice(0,14) + "." + "9" + "." + cod_formatado[14]
    }

    
}

function fechar(){
    document.getElementById("modal").classList.remove("open")
}