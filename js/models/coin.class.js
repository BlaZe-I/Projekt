class Coin extends MoveableObject {
    width = 100;
    height = 100;

    constructor(x, y) {
        super().loadImage('img_pollo_locco/img/8_coin/coin_1.png');
        this.x = x;
        this.y = y;
    }

    isCollected(character) {
        return character.itsColliding({
            x: this.x + 32, y: this.y + 32, width: 36, height: 36
        });
    }
}
