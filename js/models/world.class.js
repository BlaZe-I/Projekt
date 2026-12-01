class World {

    character = new Character();
    level = level1;
    canvas;
    ctx;
    camera_x = 0;
    statusBar = new StatusBar();
    throwableObject = [];
    coinBar = new InventoryBar('1_statusbar_coin', 50, 5);
    bottleBar = new InventoryBar('3_statusbar_bottle', 100, 8);
    sounds = new SoundManager();
    gameOver = false;
    gameInterval;
    animationFrame;

    constructor(canvas, keyboard) {
        this.ctx = canvas.getContext('2d');
        this.canvas = canvas;
        this.keyboard = keyboard;
        this.setWordl();
        this.draw();
        this.run();
    }


    setWordl() {
        this.character.world = this;
    }

    run() {
        this.gameInterval = setInterval(() => {
            if (this.gameOver) return;
            this.checkCollisions();
            if (this.gameOver) return;
            this.checkCollectibles();
            this.checkBottleCollisions();
        }, 30);
    }

    checkTrowObjects(){
        if (this.keyboard.C && !this.gameOver && this.character.bottles > 0) {
            let direction = this.character.otherDirection;
            let x = this.character.x + (direction ? -25 : 70);
            let bottle = new ThrowableObject(x, this.character.y + 100, direction);
            this.throwableObject.push(bottle);
            this.character.bottles--;
            this.bottleBar.setAmount(this.character.bottles);
            this.sounds.play('throw');
        }
    }

    checkCollisions() {
        this.level.enemis.forEach((enemy) => {
            if (this.gameOver || enemy.isDead()) return;
            if (this.character.itsColliding(enemy)) {
                if (enemy instanceof Chicken && this.character.speedY < 0 &&
                    this.character.y + this.character.height < enemy.y + 32) {
                    enemy.die();
                    this.character.speedY = 12;
                    this.sounds.play('hit');
                } else if (this.character.canBeHit()) {
                    this.character.hit();
                    this.statusBar.setPercentage(this.character.energy);
                    this.sounds.play('hurt');
                    if (this.character.isDead()) this.finishGame(false);
                }
            }
        });
    }


    checkCollectibles() {
        this.level.coins = this.level.coins.filter(coin => {
            if (coin.isCollected(this.character)) {
                this.character.coins++;
                this.coinBar.setAmount(this.character.coins);
                this.sounds.play('coin');
                return false;
            }
            return true;
        });
        this.level.bottles = this.level.bottles.filter(bottle => {
            if (bottle.isCollected(this.character)) {
                this.character.bottles++;
                this.bottleBar.setAmount(this.character.bottles);
                this.sounds.play('bottle');
                return false;
            }
            return true;
        });
    }

    checkBottleCollisions() {
        this.throwableObject = this.throwableObject.filter(bottle => {
            if (this.gameOver) return true;
            let enemy = this.level.enemis.find(enemy =>
                !enemy.isDead() && bottle.itsColliding(enemy)
            );
            if (enemy) {
                if (enemy instanceof Chicken) {
                    enemy.die();
                } else {
                    enemy.hit(25);
                    if (enemy.isDead()) this.finishGame(true);
                }
                this.sounds.play('hit');
            }
            if (enemy || bottle.y > 480 || bottle.x < -720 || bottle.x > 2880) {
                bottle.stopIntervals();
                return false;
            }
            return true;
        });
    }

    finishGame(won) {
        if (this.gameOver) return;
        this.gameOver = true;
        clearInterval(this.gameInterval);
        this.sounds.stop();
        this.sounds.play(won ? 'win' : 'lose');
        setTimeout(() => {
            this.stop();
            showEndScreen(won);
        }, 700);
    }

    stop() {
        clearInterval(this.gameInterval);
        cancelAnimationFrame(this.animationFrame);
        this.character.stopIntervals();
        this.level.enemis.forEach(enemy => enemy.stopIntervals());
        this.throwableObject.forEach(bottle => bottle.stopIntervals());
        this.sounds.stop();
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.translate(this.camera_x, 0);
        this.addObjectsToMap(this.level.backgroundObjects);

        this.ctx.translate(-this.camera_x, 0);
        this.addToMap(this.statusBar);
        this.addToMap(this.coinBar);
        this.addToMap(this.bottleBar);
        this.ctx.translate(this.camera_x, 0);

        this.addObjectsToMap(this.level.coins);
        this.addObjectsToMap(this.level.bottles);
        this.addToMap(this.character);
        this.addObjectsToMap(this.level.clouds);



        this.addObjectsToMap(this.level.enemis);
        this.addObjectsToMap(this.throwableObject);


        this.ctx.translate(-this.camera_x, 0);




        let self = this;

        this.animationFrame = requestAnimationFrame(function () {
            self.draw();
        }
        )
    };

    addObjectsToMap(objects) {
        objects.forEach(o => {
            this.addToMap(o);
        });
    }

    addToMap(mo) {
        if (mo.otherDirection) {
            this.flipImage(mo);
        }
        mo.draw(this.ctx);


        mo.drawFrame(this.ctx);

        if (mo.otherDirection) {
            this.flipImageBack(mo);
        }
    }

    flipImage(mo) {
        this.ctx.save();
        this.ctx.translate(mo.width, 0);
        this.ctx.scale(-1, 1);
        mo.x = mo.x * -1;
    }

    flipImageBack(mo) {
        mo.x = mo.x * -1;
        this.ctx.restore();
    }
}