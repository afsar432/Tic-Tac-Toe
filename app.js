let container = document.querySelector(".game");
let boxes = document.querySelectorAll('.box');
let resetBtn = document.querySelector('#reset-btn');
let winner_prompt = document.querySelector('.winner-prompt');
let msg = document.querySelector('#msg');
let btnColse = document.querySelector('.close');

let turnO = true;
let winningArray = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

boxes.forEach( box =>{
    box.addEventListener('click', ()=>{
        console.log(`Button was click`);
        if(turnO){
            box.innerHTML = 'O';
            box.classList.add('O');
            box.classList.remove("X");
            turnO = false;
        } else{
            box.innerHTML = 'X';
            box.classList.add("X");
            box.classList.remove('O');
            turnO = true;
        }
        box.disabled = true;
        checkwinner();
    })
    
})

const checkwinner = ()=>{
    let winnerFound = false;
    for(let array of winningArray){

        // console.log(`${boxes[array[0]].innerText} ${boxes[array[1]].innerHTML} ${boxes[array[2]].innerHTML}`);
        let pos1Val = boxes[array[0]].textContent.trim();
        let pos2Val = boxes[array[1]].textContent.trim();
        let pos3Val = boxes[array[2]].textContent.trim();
        

        if(pos1Val !== "" && pos2Val !=="" && pos3Val !== ""){
            if(pos1Val === pos2Val && pos2Val === pos3Val){
                console.log(`winner is ${pos1Val}`);
                winner_prompt.classList.remove('hide');
                msg.innerText = `Congratulation✅, Winner is ${pos1Val}`;
                winnerFound = true;
                boxes.forEach(box=>box.disabled = true);
                return;
            }
        }
    }

    if(!winnerFound){
        let isDraw = [...boxes].every(box => box.innerText.trim() !=="");
        if(isDraw){
            console.log("Game is Draw");
            winner_prompt.classList.remove('hide');
            msg.innerText = `Game is Drawn`;
            // draw.innerText = `Game is Draw, No one is Winner`;
            
            
            
        }
    }
};

const reset = ()=>{
    console.log("Reset button pressed");
    boxes.forEach(box =>{
        box.disabled = false;
        box.textContent = "";
        msg.innerText = "";
    })
}

btnColse.addEventListener('click', ()=>{
    reset();
    winner_prompt.classList.add('hide');
})

//RESET BUTTON FUNCTIONALITY
resetBtn.addEventListener('click', reset)
