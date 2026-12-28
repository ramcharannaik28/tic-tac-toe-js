let games=document.querySelectorAll(".game");
let reset=document.querySelector("#reset-btn");
let newbtn=document.querySelector("#newgame");
let msgcont=document.querySelector(".msg-container");
let win=document.querySelector("#win");
let turnO=true;
const winPatterns=[
	[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[2,4,6],[0,4,8]
];
games.forEach((game)=>{
	game.addEventListener("click",()=>{
		console.log("the box was clicked");
		if(turnO){
			game.innerText="O";
			turnO=false;
		}
		else{
			game.innerText="X";
			turnO=true;
		}
		game.disabled=true;
		winner();
	});
});
const resetg=()=>{
turnO=true;
enablebox();
msgcont.classList.add("hide");
}
const disablebox=()=>{
	for(let i of games){
		i.disabled=true;
		
	}
}
const enablebox=()=>{
	for(let i of games){
		i.disabled=false;
		i.innerText="";
	}
}
const showWinner =(val1) =>{
win.innerText=`Congratulation the Winner is ${val1}`;
msgcont.classList.remove("hide");
disablebox();
}
const winner =() =>{
 for( let pattern of winPatterns){
	let val1=games[pattern[0]].innerText;
		let val2=games[pattern[1]].innerText;
			let val3=games[pattern[2]].innerText;
			if(val1!=""&&val2!=""&&val3!=""){
				if(val1 === val2 && val2 === val3){
					console.log("You are the winner",val1);
					showWinner(val1);
				}
			}


 }
}
newbtn.addEventListener("click",resetg);
reset.addEventListener("click",resetg);
