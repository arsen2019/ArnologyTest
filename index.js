
let cube = document.querySelector(".cube")
let blue_area = document.querySelector('.blue_area')
let red_area = document.querySelector('.red_area')
let numberof_steps

let blue_players = {
    start: 1,
    players: 0,
    first: {
        figure:{},
        cell: 1,
        hasStarted:false,

    },
    second:{
        figure:{},
        cell: 1,
        hasStarted:false,
    }
}
blue_area.addEventListener('click', ()=>{
        blue_players.players += 1
        movePlayer(numberof_steps, blue_players)
        console.log(blue_players.players)
} )



cube.addEventListener('click', cubeRotation)

function cubeRotation(){
    cube.innerHTML = ""
    numberof_steps = Math.ceil(Math.random()* 6)
    cube.classList.add("cubeshake")
    setTimeout(()=> {
        cube.innerHTML = numberof_steps
        cube.classList.remove("cubeshake")
    }, 500)
    setTimeout(()=> {
        choosePlayer()
        // movePlayer(numberof_steps, blue_players)
    }, 500)
    
}

// function sparkle(){
//     console.log(blue_area)
//     blue_area.classList.add("sparkle")
//     red_area.classList.add("sparkle")
// }
function choosePlayer(){
    let figures = document.querySelector('.blue_figure_1')
    movePlayer(numberof_steps, figures)
}



function movePlayer(steps, player){
    blue_players.first.figure = player
    board = document.querySelectorAll('cell')
    for(let i = 0; i < steps; i ++){
        let cell = document.querySelector(`.step_${blue_players.first.cell}`)
        console.log(blue_players.first.figure)
        cell.innerHTML = "O"
        blue_players.first.cell += 1
        
    }



}

// function movesPlayer(player, numberof_steps){
//         for(let i = 0; i <= numberof_steps; i ++){
//         player.first.y = player.first.y - 30
//         player.first.figure.style.top = `${player.first.y}px`
//            }
// }

// sparkle()