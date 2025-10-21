function mostraSenha(){
    var inpuPass = document.getElementById('senha')
    var btnShowPass = document.getElementById('btn-senha')

    if(inpuPass.type === 'password'){
        inpuPass.setAttribute('type', 'text')
        btnShowPass.classList.replace('bi-eye-slash-fill','bi-eye-fill')
    }else{
        inpuPass.setAttribute('type', 'password')
        btnShowPass.classList.replace('bi-eye-fill','bi-eye-slash-fill')
    }
    
  document.querySelector("form").addEventListener("submit", function(e) {
      alert("✅ Você está logado com sucesso!");
     
    });

  
}