
    let numeroSecreto = 0;
    let intentos = 0;
    let listaNumerosSorteados = [];
    let numeroMaximo = 10;
    //console.log(numeroSecreto);

    function asignaTextoElemento(elemento, texto){
        let elementoHTML = document.querySelector(elemento);
        elementoHTML.innerHTML = texto;
        return;
    }

    function verificarIntento(){
        let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);  
            //console.log(typeof(numeroDeUsuario));
            //console.log(numeroSecreto);
            //console.log(numeroDeUsuario);
            //console.log(numeroDeUsuario === numeroSecreto);
            //console.log(intentos);
            if (numeroDeUsuario === numeroSecreto) {
                asignaTextoElemento('P',`¡Acertaste! el numero secreto era ${numeroSecreto}, lo hiciste en ${intentos} ${(intentos===1) ? 'intento': 'intentos'}`)
                document.getElementById('reiniciar').removeAttribute('disabled');
                document.querySelector('#iniciar').setAttribute('disabled','true');
            }else {
                // El usuario no acertó
                if (numeroDeUsuario>numeroSecreto){
                 asignaTextoElemento('p','El número secreto es menor');
                }else {
                 asignaTextoElemento('p','El número secreto es mayor');  
                }
               intentos++;
               limpiarCaja();
            }
           return;     
        }
        
        //alert('click desde el boton');
        function limpiarCaja(){
            document.querySelector('#valorUsuario').value = '';
        //let valorCaja = document.querySelector('#alorUsuario');
        //valorCaja.value='';
        }

    function generarNumeroSecreto() {
        let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
        //si numero generado esta incluido en la lista
        console.log(numeroGenerado);
        console.log(listaNumerosSorteados);
        //Preguntar si ya sorteamos todos los numeros
        if (listaNumerosSorteados.length == numeroMaximo){
            asignaTextoElemento('p','⚠️ Ya fueron sorteados todos los números posibles');

        }else{

            if (listaNumerosSorteados.includes(numeroGenerado)){
                return generarNumeroSecreto();
            } else{
                listaNumerosSorteados.push(numeroGenerado);
                return numeroGenerado;
            }
        }
    }    

    function condicionesIniciales(){
        asignaTextoElemento('h1', 'JDMM - Adivina el número secreto');
        asignaTextoElemento('p', `Ingresa un numero entre 1 y ${numeroMaximo}`);
        numeroSecreto = generarNumeroSecreto();
        console.log(numeroSecreto);
        intentos = 1;
    }

    function reiniciarJuego(params) {
        //limpiar caja
        limpiarCaja();
        //activa boton iniciar
        document.getElementById('iniciar').removeAttribute('disabled');
        //mensaje intervalo de #
        //generar numero aleatorio
        //inicializar el numero de interntos
        condicionesIniciales();
        //deshabilitar boton de nuevo juego
        document.querySelector('#reiniciar').setAttribute('disabled','true');
    }

    condicionesIniciales(); 
    //console.log(numeroSecreto);
    
        let parrafo = document.querySelector('p')
        parrafo.innerHTML = 'Ingresa un numero entre 1 y 10'
