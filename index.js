let cube = document.querySelector(".cube")
let blue_area = document.querySelector('.blue_area')
let red_area = document.querySelector('.red_area')

let blue_players = {
    color: "blue",
    start_cell: 1,
    figures: [],
    active_figure: null
};

let red_players = {
    color: "red",
    start_cell: 27,
    figures: [],
    active_figure: null
};

let game_state = {
    current_player: null,
    is_game_started: false
};

let can_rotate_dice = false;
let is_moving = false;

function startGame() {
    collect_figures(blue_players, ".blue_area");
    collect_figures(red_players, ".red_area");
    sparkle();
    blue_area.onclick = () => handle_area_click(blue_players);
    red_area.onclick = () => handle_area_click(red_players);
    cube.onclick = cubeRotation;
}

function handle_area_click(player) {
    if (!game_state.is_game_started) {
        game_state.is_game_started = true;
        game_state.current_player = player;
        stopSparkle();
        add_new_figure(player);
        return;
    }
    if (game_state.current_player === player && !is_moving) {
        const is_occupied = player.figures.some(f => f.cell === player.start_cell && f.distance < 52);
        if (!is_occupied) add_new_figure(player);
    }
}

function collect_figures(player, selector) {
    document.querySelectorAll(`${selector} .figure`).forEach(el => {
        player.figures.push({
            element: el,
            cell: 0,
            distance: 0,
            hasStarted: false,
            isFinished: false
        });
    });
}

function cubeRotation(){
    if (!can_rotate_dice || is_moving) return;
    const steps = Math.ceil(Math.random() * 6);
    cube.classList.add("cubeshake");
    setTimeout(() => {
        cube.innerHTML = steps;
        cube.classList.remove("cubeshake");
        movePlayer(steps);
    }, 400);
}

function add_new_figure(player) {
    const fig = player.figures.find(f => !f.hasStarted);
    if (!fig) return;
    fig.hasStarted = true;
    fig.cell = player.start_cell;
    fig.distance = 1;
    place_figure(fig);
    choosePlayer(player, fig);
}

function start_turn(player) {
    clear_all_visuals();
    can_rotate_dice = false;
    player.figures.forEach(f => {
        if (!f.isFinished) f.element.classList.add("active-player");
    });
}

function sparkle(){
    blue_area.classList.add("sparkle")
    red_area.classList.add("sparkle")
}

function stopSparkle() {
    blue_area.classList.remove("sparkle");
    red_area.classList.remove("sparkle");
}

function choosePlayer(player, figure){
    if (figure.isFinished) return;
    player.figures.forEach(f => f.element.classList.remove("active-player"));
    player.active_figure = figure;
    figure.element.classList.add("selected");
    can_rotate_dice = true;
}

function movePlayer(steps) {
    const fig = game_state.current_player.active_figure;
    if (!fig) return;
    is_moving = true;
    can_rotate_dice = false;
    let moved = 0;
    const interval = setInterval(() => {
        if (moved === steps || fig.distance > 58) {
            clearInterval(interval);
            if (fig.distance > 58) fig.isFinished = true;
            is_moving = false;
            end_turn();
            return;
        }
        fig.distance++;
        if (fig.distance < 51) {
            fig.cell = (fig.cell % 52) + 1;
        }
        place_figure(fig);
        moved++;
    }, 350);
}

function place_figure(fig) {
    let selector = "";
    if (fig.distance < 51) {
        selector = `.step_${fig.cell}`;
    } else {
        const track_idx = fig.distance - 50;
        const color = blue_players.figures.includes(fig) ? "blue" : "red";
        selector = `.${color}_win_track_${track_idx}`;
    }
    const cell = document.querySelector(selector);
    if (!cell) return;
    cell.appendChild(fig.element);
    const figuresInCell = cell.querySelectorAll('.figure');
    if (figuresInCell.length > 1) {
        cell.classList.add("squeeze_cell");
    } else {
        cell.classList.remove("squeeze_cell");
    }
    fig.element.onclick = (e) => {
        e.stopPropagation();
        const owner = blue_players.figures.includes(fig) ? blue_players : red_players;
        if (game_state.current_player === owner && !is_moving && !fig.isFinished) {
            owner.figures.forEach(f => f.element.classList.remove("selected"));
            choosePlayer(owner, fig);
        }
    };
}

function end_turn() {
    clear_all_visuals();
    game_state.current_player.active_figure = null;
    game_state.current_player = (game_state.current_player === blue_players) ? red_players : blue_players;
    start_turn(game_state.current_player);
}

function clear_all_visuals() {
    document.querySelectorAll(".figure").forEach(f => {
        f.classList.remove("active-player", "selected");
    });
}

startGame();