            //1 Papel, 2 Piedra, 3 Tijera
            function random(min, max){
                return Math.floor(Math.random() * (max - min + 1) + min)

            }
            function eleccion(pick){
                    let resultado = ""
                if(pick == 1){    
                    resultado = "Papel"
                } else if(pick == 2){
                    resultado = "Piedra"
                } else if(pick == 3){
                    resultado = "Tijeras"
                } else {
                    resultado = "erroneo"
                }
            return resultado
            }
            function win(cantidadw){
                return wins += cantidadw 
            }
            function lose(cantidadp){
                return loss += cantidadp
            }
           // function victorias(pick2, pick3){
            //    if(yo == pick2 && bot == pick3){
            //        win(1)  
            //    } else if (yo == pick2 && bot == pick3){
            //        win(1)
            //    }else if (yo == pick2 && bot == pick3){
            //        win(1)
            //    }else lose(1)
            //}


         let yo = 0   
         let bot = 0
         let wins = 0
         let loss = 0

         while(wins < 3 && loss < 3){
         bot = random(1, 3)
         yo = prompt("Elige: 1 para jugar papel, 2 para piedra o 3 para tijeras")

        alert("Bot elige " + eleccion(bot))
        alert("Tu eliges " + eleccion(yo))



        if(bot == yo){
            alert("Empate bro, juega otra vez.")
       } else if(yo == 1 && bot == 2){
            alert("Felicidades papu, haz ganado :D")
                win(1)
                alert("Llevas "+ wins + " ganadas y "+ loss +" perdidas." )
        } else if(yo == 2 && bot == 3){
            alert("Felicidades papu, has ganado :D")
                win(1)
                alert("Llevas "+ wins + " ganadas y "+ loss +" perdidas." )
        } else if(yo == 3 && bot == 1){
            alert("Felicidades papu, has ganado :D")
                win(1)
                alert("Llevas "+ wins + " ganadas y "+ loss +" perdidas." )
        }
        else {
            alert("Perdiste papu, intenta de nuevo :,v")
                lose(1)
                alert("Llevas "+ loss + " perdidas y "+ wins + " ganadas." )
        }
    }

       if(wins == 3){
        alert("Felicidades, ganaste.")
       }else if(loss == 3){
        alert("Aweoneitor perdiste.")
       }
      /* function ResetTotal(){
       let seccionReset = document.getElementById("LetMeCook")
       let botonReiniciar = document.getElementById("Reset")
       botonReiniciar.addEventListener("click", reiniciarJuego)
        reiniciarJuego()
        }
       function reiniciarJuego(){
        location.reload()
       }*/
