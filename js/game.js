let canvas;


let world;
let keyboard = new Keyboard();











function init() {
    canvas = document.getElementById('canvas');
}

function startGame() {
    let muted = world && world.sounds.muted;
    if (world) world.stop();
    keyboard = new Keyboard();
    initLevel();
    world = new World(canvas, keyboard);
    document.getElementById('startScreen').hidden = true;
    document.getElementById('endScreen').hidden = true;
    if (muted) world.sounds.toggle();
    world.sounds.start();



    console.log('My Charcter is', world.character);


}

window.addEventListener("keydown", (event) => {
    if (event.keyCode == 68) {
        keyboard.RIGHT = true;
    }
    if (event.keyCode == 65) {
        keyboard.LEFT = true;
    }
    if (event.keyCode == 83) {
        keyboard.DOWN = true;
    }
    if (event.keyCode == 87) {
        keyboard.UP = true;
    }
    if (event.keyCode == 32) {
        keyboard.SPACE = true;
    }
    if (event.keyCode == 67) {
        keyboard.C = true;
        if (world && !event.repeat) world.checkTrowObjects();
    }
    if (event.keyCode == 32) event.preventDefault();


});

window.addEventListener("keyup", (event) => {
    if (event.keyCode == 68) {
        keyboard.RIGHT = false;
    }
    if (event.keyCode == 65) {
        keyboard.LEFT = false;
    }
    if (event.keyCode == 83) {
        keyboard.DOWN = false;
    }
    if (event.keyCode == 87) {
        keyboard.UP = false;
    }
    if (event.keyCode == 32) {
        keyboard.SPACE = false;
    }
    if (event.keyCode == 67) {
        keyboard.C = false;
    }

});

window.addEventListener('blur', () => {
    keyboard.LEFT = false;
    keyboard.RIGHT = false;
    keyboard.SPACE = false;
    keyboard.C = false;
});
