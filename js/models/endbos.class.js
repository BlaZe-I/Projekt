class Endboss extends MoveableObject {

    height = 300;
    width = 300;
    y= 150;
   

    IMAGES_Walking = [
        'img_pollo_locco/img/4_enemie_boss_chicken/2_alert/G5.png',
        'img_pollo_locco/img/4_enemie_boss_chicken/2_alert/G6.png',
        'img_pollo_locco/img/4_enemie_boss_chicken/2_alert/G7.png',
        'img_pollo_locco/img/4_enemie_boss_chicken/2_alert/G8.png',
        'img_pollo_locco/img/4_enemie_boss_chicken/2_alert/G9.png',
        'img_pollo_locco/img/4_enemie_boss_chicken/2_alert/G10.png',
        'img_pollo_locco/img/4_enemie_boss_chicken/2_alert/G11.png',
        'img_pollo_locco/img/4_enemie_boss_chicken/2_alert/G12.png',

    ];


    constructor() {

        super().loadImage(this.IMAGES_Walking[0]);

        this.loadImages(this.IMAGES_Walking);
        this.x = 1500;
        this.animate();


    }

    animate() {
        setInterval(() => {
            this.playAnimation(this.IMAGES_Walking);

        }, 100);
    }


}