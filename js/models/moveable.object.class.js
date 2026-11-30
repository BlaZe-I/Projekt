class MoveableObject {
    x = 100;
    y = 250;
    img;
    height = 100;
    width = 250;
    speed = 0.15;
    imageCache = {};
    currentImage = 0;
    otherDirection = false;
    speedY = 0;
    acceleration = 1;
    energy = 100;
    lastHit = 0;

    applyGravity() {
        setInterval(() => {
            if (this.isAboveGround() || this.speedY > 0) {
                this.y -= this.speedY;
                this.speedY -= this.acceleration;
            }

        }, 1000 / 25);

    }

    isAboveGround() {
        return this.y < 180;
    }

    loadImage(path) {
        this.img = new Image();
        this.img.src = path
    }

    draw(ctx) {
        ctx.drawImage(this.img, this.x, this.y, this.height, this.width);
    }

    drawFrame(ctx) {

        if (this instanceof Character || this instanceof Chicken)
            ctx.beginPath();
        ctx.lineWidth = "5";
        ctx.strokeStyle = "blue";
        ctx.rect(this.x, this.y, this.height, this.width);
        ctx.stroke();
    }

    itsColliding(mo) {
        return this.x + this.width > mo.x &&
            this.y + this.height > mo.y &&
            this.x < mo.x &&
            this.y < mo.y + mo.height;
    }

    hit() {

        this.energy -= 10;
        if (this.energy < 0) {
            this.energy = 0;
        } else{
            this.lastHit = new Date().getTime();
        }

    }

    isHurt(){
let timepassed = new Date().getTime() - this.lastHit;
    }

    isDead(){
        return this.energy == 0;
    }

    loadImages(arr) {
        arr.forEach((path) => {


            let img = new Image();
            img.src = path;
            this.imageCache[path] = img;
        });
    }

    moveRight() {
        this.x += this.speed;

    }




    moveLeft() {

        this.x -= this.speed;






    }

    playAnimation(images) {
        let i = this.currentImage % this.IMAGES_Walking.length;
        let path = images[i];

        this.img = this.imageCache[path];
        this.currentImage++;
    }

    jump() {
        this.speedY = 24;
    }
}