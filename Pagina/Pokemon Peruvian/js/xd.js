        let ataqueMio
        let ataqueEnemigo
        let vidaMia = 3
        let vidaEnemigo = 3  
        
       
       function startGame(){
            let selectAttack = document.getElementById("Seleccionar-ataque")
            selectAttack.style.display = "none"

            let botonPersonaje = document.getElementById("button-select")
            botonPersonaje.addEventListener("click", seleccionarPersonaje)
            
            let botonFuego = document.getElementById("button-Fire")
            botonFuego.addEventListener("click", ataqueFuego)
            
            let botonNatura = document.getElementById("button-Nature")
            botonNatura.addEventListener("click", ataqueNatura)

            let botonAgua = document.getElementById("button-Water")
            botonAgua.addEventListener("click", ataqueAgua)
            
        }

        function randomize(min, max){
            return Math.floor(Math.random() * (max - min + 1) + min )
        }

        function seleccionarPersonaje(){
            let selectAttack = document.getElementById("Seleccionar-ataque")
            selectAttack.style.display = "block"
            let sectionSelect = document.getElementById("Seleccion")
            sectionSelect.style.display = "none"
            
            let inputSalamaleco = document.getElementById("tralalero")
            let inputMalecosala = document.getElementById("tripitropi")
            let inputLinganguli = document.getElementById("chimpansini")
            /*let inputSalamalecoEVO = document.getElementById("SalamalecoEVO")
            let inputMalecosalaEVO = document.getElementById("MalecosalaEVO")
            let inputLinganguliEVO = document.getElementById("LinganguliEVO")*/
            let amigo = document.getElementById("Personaje-tuyo")

            if(inputSalamaleco.checked){
                amigo.innerHTML = "Tralalero"
            } else if (inputMalecosala.checked){
                amigo.innerHTML = "Trippi Troppi"
            } else if (inputLinganguli.checked){
                amigo.innerHTML = "Chimpansini Bananini"
            } /*else if (inputSalamalecoEVO.checked){
                amigo.innerHTML = "SalamalecoEVO"
            } else if (inputMalecosalaEVO.checked){
                amigo.innerHTML = "MalecosalaEVO"
            } else if(inputLinganguliEVO.checked){
                amigo.innerHTML = "LinganguliEVO"
            }*/ else{
                alert("Selecciona algo por favor.")
            } 
                PersonajeEnemigo()

        }

        function PersonajeEnemigo(){
            let PersonajeMalo = randomize(1, 3)
            let enemy = document.getElementById("Personaje-enemigo")
            if (PersonajeMalo == 1){
                enemy.innerHTML = "Tralalero"
            } else if (PersonajeMalo == 2){
                 enemy.innerHTML = "Trippi Troppi"
            }else if (PersonajeMalo == 3){
                 enemy.innerHTML = "Chimpansini Bananini"
            }/*else if (PersonajeMalo == 4){
                 enemy.innerHTML = "SalamalecoEVO"
            }else if (PersonajeMalo == 5){
                 enemy.innerHTML = "MalecosalaEVO"
            }else{
                 enemy.innerHTML = "LinganguliEVO"
            }*/
        }
         

        function ataqueAgua(){
          ataqueMio = "Agua"
          ataqueRandomEnemigo()
        }

        function ataqueFuego(){
            ataqueMio = "Fuego"
            ataqueRandomEnemigo()
        }

        function ataqueNatura(){
            ataqueMio = "Nature"
            ataqueRandomEnemigo()
        }

        function ataqueRandomEnemigo(){
            let ataqueRandom = randomize(1,3)
            if (ataqueRandom == 1){
                ataqueEnemigo = "Agua"
            }else if (ataqueRandom == 2){
            ataqueEnemigo = "Fuego"    
            }else {
                ataqueEnemigo = "Nature"
            }
            newMessage()
        }

        let winlosstext = ""

              function winloss(){
             let spanEnemyLifes = document.getElementById("vida-enemigo")
             let spanLifes = document.getElementById("vida-jugador")
            if(ataqueEnemigo == ataqueMio){
                winlosstext = "Empate"
            }else if(ataqueEnemigo == "Nature" && ataqueMio == "Fuego"){
                winlosstext = "-1 Vida Enemigo"
                vidaEnemigo--
                spanEnemyLifes.innerHTML = vidaEnemigo 
            }else if(ataqueEnemigo == "Agua" && ataqueMio == "Nature"){
                winlosstext = "-1 Vida Enemigo"
                vidaEnemigo--
                spanEnemyLifes.innerHTML = vidaEnemigo
            }else if(ataqueEnemigo == "Fuego" && ataqueMio == "Agua"){
                winlosstext = "-1 Vida Enemigo"
                vidaEnemigo--
                spanEnemyLifes.innerHTML = vidaEnemigo
            }else {
                winlosstext = "-1 Vida"
                vidaMia--
                spanLifes.innerHTML = vidaMia
            }
            revisionVidas()
        }

        function revisionVidas(){
            if (vidaEnemigo == 0){
                alert("GANASTE BRO ERES EL G.O.A.T.")
                CreateResetButton()
            let botonFuego = document.getElementById("button-Fire")
            botonFuego.disabled = true
            
            let botonNatura = document.getElementById("button-Nature")
            botonNatura.disabled = true

            let botonAgua = document.getElementById("button-Water")
            botonAgua.disabled = true
            }else if (vidaMia == 0){
                CreateResetButton()
                alert("Bro borra el juego.")
            let botonFuego = document.getElementById("button-Fire")
            botonFuego.disabled = true
            
            let botonNatura = document.getElementById("button-Nature")
            botonNatura.disabled = true

            let botonAgua = document.getElementById("button-Water")
            botonAgua.disabled = true
            }

        }

        function newMessage(){
            winloss()
            let parrafoNew = document.createElement("p")
            let sectionMSG = document.getElementById("mensajes")
            parrafoNew.innerHTML = "Usas " + ataqueMio + " para atacar y tu rival utiliza "+ ataqueEnemigo + " " + winlosstext
            sectionMSG.appendChild(parrafoNew)
           
        }

        function CreateResetButton(){
            let seccionReset = document.getElementById("Restart")
            let crearButtonReset = document.createElement("button")
            crearButtonReset.innerHTML = "Reiniciar"

            seccionReset.appendChild(crearButtonReset)
            crearButtonReset.addEventListener("click", resetGame)
        }
    
        function resetGame(){
            location.reload()
        }
window.addEventListener("load", startGame)