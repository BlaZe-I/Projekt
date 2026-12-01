class ThrowableObject extends MoveableObject{

    constructor(x,y,direction = false){
        super().loadImage('img_pollo_locco/img/6_salsa_bottle/bottle_rotation/1_bottle_rotation.png');
        this.x = x;
        this.y = y;

        this.height = 60;
        this.width = 50;
        this.otherDirection = direction;
        this.throw();
    }


    throw(){
        this.speedY = 16;
        this.applyGravity();
        this.startInterval(() => {
            if (this.otherDirection) {
                this.x -= 10;
            } else {
                this.x += 10;
            }
        }, 25);
    }

}