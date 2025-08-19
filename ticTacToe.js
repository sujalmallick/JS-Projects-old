let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector(".reset-btn");
let msgContainer=document.querySelector(".msg-container");
let winnermsg=document.querySelector("#winner");

let count=0;
let turn0 = true;

const winPatterns=[
    [0,1,2],
    [0,3,6],
    [3,4,5],
    [1,4,7],
    [6,7,8],
    [2,5,8],
    [0,4,8],
    [2,4,6]

];
 const resetGame =() =>{
    turn0=true;
    count=0;
    enableBoxes();
    msgContainer.classList.add(".hide");
    location.reload(1);


};

boxes.forEach((box) => {
    box.addEventListener("click",()=>
    {
       console.log("Box was clicked");
       if(turn0)
       {
        box.innerText="O";
        turn0=false;
       }
        else{
            box.innerText="X";
            turn0=true;
        }
        box.disabled=true;
        count++;
        checkWinner();

       });
    });
    const disableBoxes = () => {
        for (let box of boxes) {
          box.disabled = true;
        }
      };
      
      const enableBoxes = () => {
        for (let box of boxes) {
          box.disabled = false;
          box.innerText = "";
        }
      };
const showWinner = (winnermsg) => {
        winner.innerText=`Winner is ${winnermsg}`;
        msgContainer.classList.remove("hide");
        disableBoxes();
        

    };

const checkWinner=() =>{
    for(let pattern of winPatterns)
    {
        console.log(pattern[0],pattern[1],pattern[2]);
        let pos1=boxes[pattern[0]].innerText;
        let pos2=boxes[pattern[1]].innerText;
        let pos3=boxes[pattern[2]].innerText;

        if(pos1 !="" && pos2 !="" && pos3 !="")
        {
            if(pos1 === pos2 && pos2 === pos3){
                console.log("Winner");
                showWinner(pos1);
                return true;

            }
        }
    }
};
resetBtn.addEventListener("click",resetGame);