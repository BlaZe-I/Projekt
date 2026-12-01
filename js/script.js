function showEndScreen(won) {
    let screen = document.getElementById('endScreen');
    let image = document.getElementById('endImage');
    image.src = won ? 'img_pollo_locco/img/You won, you lost/You Win A.png' :
        'img_pollo_locco/img/You won, you lost/Game Over.png';
    image.alt = won ? 'Gewonnen!' : 'Game Over';
    screen.hidden = false;
}

function fullscreen() {
    let game = document.getElementById('gameContainer');
    if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
    } else {
        game.requestFullscreen().catch(() => {});
    }
}

function toggleSound() {
    if (!world) return;
    world.sounds.toggle();
    document.getElementById('soundButton').textContent = world.sounds.muted ? 'Ton an' : 'Ton aus';
}
