const senhaEl = document.getElementById("senha");
const msg = document.getElementById("mensagem");

function gerarSenha(){

    const tamanho = parseInt(document.getElementById("tamanho").value);

    const usarMaiusculas = document.getElementById("maiusculas").checked;
    const usarMinusculas = document.getElementById("minusculas").checked;
    const usarNumeros = document.getElementById("numeros").checked;
    const usarSimbolos = document.getElementById("simbolos").checked;

    const maiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const minusculas = "abcdefghijklmnopqrstuvwxyz";
    const numeros = "0123456789";
    const simbolos = "#@!$%&*()_+-=[]{}<>?";

    let caracteres = "";

    if(usarMaiusculas) caracteres += maiusculas;
    if(usarMinusculas) caracteres += minusculas;
    if(usarNumeros) caracteres += numeros;
    if(usarSimbolos) caracteres += simbolos;

    if(caracteres === ""){
        senhaEl.textContent = "Selecione pelo menos 1 opção!";
        return;
    }

    let senha = "";

    for(let i = 0; i < tamanho; i++){
        const rand = Math.floor(Math.random() * caracteres.length);
        senha += caracteres[rand];
    }

    senhaEl.textContent = senha;
    msg.textContent = "";
}

function copiarSenha(){

    const senha = senhaEl.textContent;

    if(!senha || senha.includes("Selecione")){
        msg.textContent = "Gere uma senha primeiro!";
        return;
    }

    navigator.clipboard.writeText(senha)
        .then(() => {
            msg.textContent = "Senha copiada!";
            setTimeout(() => msg.textContent = "", 2000);
        })
        .catch(() => {
            msg.textContent = "Erro ao copiar!";
        });
}
function copiarSenha(){

    const senha = senhaEl.textContent.trim();

    if(!senha || senha.includes("Selecione") || senha.includes("gerar")){
        msg.textContent = "⚠️ Gere uma senha primeiro!";
        return;
    }

    // Método 1: moderno
    if(navigator.clipboard && window.isSecureContext){

        navigator.clipboard.writeText(senha)
            .then(() => {
                mostrarMsg("✅ Senha copiada!");
            })
            .catch(() => {
                copiarFallback(senha);
            });

    } else {
        // Método 2: fallback
        copiarFallback(senha);
    }
}

function copiarFallback(texto){

    const input = document.createElement("textarea");
    input.value = texto;

    document.body.appendChild(input);
    input.select();
    input.setSelectionRange(0, 99999);

    document.execCommand("copy");

    document.body.removeChild(input);

    mostrarMsg("✅ Senha copiada!");
}

function mostrarMsg(texto){

    msg.textContent = texto;

    setTimeout(() => {
        msg.textContent = "";
    }, 2000);
}