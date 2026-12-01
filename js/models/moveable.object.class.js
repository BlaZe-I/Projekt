class MoveableObject extends DrawableObject {
    speed = 0.15;
    otherDirection = false;
    speedY = 0;
    acceleration = 1;
    energy = 100;
    lastHit = 0;
    intervals = [];

    startInterval(fn, time) {
        let interval = setInterval(fn, time);
        this.intervals.push(interval);
    }

    stopIntervals() {
        this.intervals.forEach(interval => clearInterval(interval));
        this.intervals = [];
    }

    canBeHit() {
        return !this.isDead() && Date.now() - this.lastHit >= 1000;
    }

    applyGravity() {
        this.startInterval(() => {
            if (this.isAboveGround() || this.speedY > 0) {
                this.y -= this.speedY;
                this.speedY -= this.acceleration;
            }

        }, 1000 / 25);

    }

    isAboveGround() {
        if(this instanceof ThrowableObject){
            return true;
        }else{ 
        return this.y < 180;
        }
    }



drawFrame(ctx) {
    if (this instanceof Character || this instanceof Chicken) {
        ctx.beginPath();
        ctx.lineWidth = 5;
        ctx.strokeStyle = "blue";
        ctx.rect(this.x, this.y, this.width, this.height);
        ctx.stroke();
    }
}

    itsColliding(mo) {
        return this.x + this.width > mo.x &&
            this.y + this.height > mo.y &&
            this.x < mo.x + mo.width &&
            this.y < mo.y + mo.height;
    }

    hit(damage = 10) {

        this.energy -= damage;
        if (this.energy < 0) {
            this.energy = 0;
        } else {
            this.lastHit = new Date().getTime();
        }

    }

    isHurt() {
        let timepassed = new Date().getTime() - this.lastHit;
        timepassed = timepassed / 1000;
        return timepassed < 0.3;
    }

    isDead() {
        return this.energy == 0;
    }

    moveRight() {
        this.x += this.speed;

    }

    moveLeft() {

        this.x -= this.speed;
    }

    playAnimation(images) {
        let i = this.currentImage % images.length;
        let path = images[i];

        this.img = this.imageCache[path];
        this.currentImage++;
    }

    jump() {
        this.speedY = 24;
    }
}