let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#resetbtn");
let newGameBtn=document.querySelector("#newbtn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
let turnO=true;//playerX,playerO
const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];
boxes.forEach((box) => {
    box.addEventListener("click",()=>{
        if(turnO){//playerO
            box.innerText="O";
            box.style.color = "red";
            turnO=false;
        }
        else{//playerX
            box.innerText="X";
            box.style.color = "blue";
            turnO=true;
        }
        box.disabled=true;
        checkWinner();
    });

});
const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}
const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
        msgContainer.classList.add("hide");
        box.style.color = "";
    }
}
const checkWinner=()=>{
    for(let pattern of winPatterns){
        let pos1Val=boxes[pattern[0]].innerText;
        let pos2Val=boxes[pattern[1]].innerText;
        let pos3Val=boxes[pattern[2]].innerText;
        if(pos1Val!="" &&pos2Val!=""&&pos3Val!=""){
            if(pos1Val===pos2Val&&pos2Val===pos3Val){
                
                showWinner(pos1Val);
            }
        }
    }
};
const showWinner=(winner)=>{
        msg.innerText=`Congrulations winner is ${winner}`;
        msgContainer.classList.remove("hide");
        disableBoxes();
}
const resetGame=()=>{
    turnO=true;
    enableBoxes();
}
newGameBtn.addEventListener("click",resetGame);
resetbtn.addEventListener("click",resetGame);
