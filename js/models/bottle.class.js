class Bottle extends MoveableObject {
    width = 75;
    height = 75;

    constructor(x, y) {
        super().loadImage('img_pollo_locco/img/6_salsa_bottle/1_salsa_bottle_on_ground.png');
        this.x = x;
        this.y = y;
    }

    isCollected(character) {
        return character.itsColliding({
            x: this.x + 33, y: this.y + 15, width: 28, height: 52
        });
    }
}
