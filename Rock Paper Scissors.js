let score= JSON.parse(localStorage.getItem('score')) || 

{ wins:0, losses:0,ties:0 };
/*
if(score === null){
   score = {
    wins:0,losses:0,ties:0
  }
}
*/

function updatScore(){ 
    document.querySelector('.score-text')
  .innerHTML=`
  Wins:${score.wins}, Losses: ${score.losses},Ties:${score.ties}`;

  

}
updatScore();



function  pickComputerMove(){
    const randomNumber = Math.random() ;
 let computerMove ='';

    if( randomNumber >= 0 && randomNumber < 1 /3){
    computerMove = 'rock';

      
    }else if( randomNumber >= 1/3 && randomNumber < 2 /3){
    computerMove ='paper';

    }else if(randomNumber >= 2/3 && randomNumber < 1){
    computerMove ='scissors';

    } 

    return computerMove;
} 

let isAutoPlaying = false; 

let intervalId;
function autoPlay(){
  if(!isAutoPlaying){
 intervalId = setInterval( function(){
  const palyerMove = pickComputerMove();
  PlayGame(palyerMove);
}, 1500);
isAutoPlaying = true ;
}else{ clearInterval(intervalId);

  isAutoPlaying =false;
}

}

document.querySelector('.rock-btn').addEventListener('click', ()=>{
  PlayGame('rock')
})


document.body.addEventListener('keydown' ,(event)=> {
if(event.key === 'r'){ PlayGame('rock')}
else if (event.key === 'p') {
  PlayGame('paper')
} 

else if(event.key ==='s'){
  PlayGame('scissors')
}

})


function PlayGame(palyerMove){
      const computerMove= pickComputerMove() ;

    let resulte ='';
    if(palyerMove === 'rock'){
        if(computerMove === 'rock'){
        resulte='tie.'

      }else if(computerMove === 'scissors'){
        resulte='you win.'
      }
      else if(computerMove === 'paper'){
        resulte='you lose.'
    }
    }
    /************************************************ */
    if(palyerMove === 'paper'){
        if(computerMove === 'paper'){
          resulte='tie.'

        }else if(computerMove === 'rock'){
          resulte='you win.'
        }
        else if(computerMove === 'scissors'){
          resulte='you lose.'
        }
    }
    
    /***************************************************** */
    if(palyerMove === 'scissors'){
        if( computerMove === 'scissors'){
          resulte='tie.'
      
        }else if(computerMove === 'paper'){
          resulte='you win.'
        }
        else if(computerMove === 'rock'){
          resulte='you lose.'
        }
    
    }



  if(resulte === 'you win.'){
  score.wins += 1;

  }else if(resulte === 'you lose.'){
    score.losses +=1
  } else if(resulte === 'tie.'){
    score.ties +=1
    
  }
  localStorage.setItem('score', JSON.stringify(score) );
 
  updatScore();

  document.querySelector('.score-result').innerHTML=resulte;
  document.querySelector('.player-computer-moves').innerHTML=`            
  
  You <img src="./imgs/${palyerMove}-emoji.png" class="move-icon">

            <img src="./imgs/${computerMove}-emoji.png" class="move-icon">
              computer
              
              ` ;

} 

function ResetScore(){
  score.wins=0;
  score.losses=0;
  score.ties=0;
  localStorage.removeItem('score')

  updatScore();
}
 