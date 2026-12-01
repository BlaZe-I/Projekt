let level1;

function initLevel() {
    level1 = new Level([
        new Chicken(),
        new Chicken(),
        new Chicken(),
        new Endboss(),
    ],
[
        new Cloud()],

[
        new BackgroundObject('img_pollo_locco/img/5_background/layers/air.png', -720, 0),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/3_third_layer/2.png', -720, 0),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/2_second_layer/2.png', -720, 0),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/1_first_layer/2.png', -720, 0),

        new BackgroundObject('img_pollo_locco/img/5_background/layers/air.png', 0, 0),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/3_third_layer/1.png', 0, 0),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/2_second_layer/1.png', 0, 0),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/1_first_layer/1.png', 0, 0),

        new BackgroundObject('img_pollo_locco/img/5_background/layers/air.png', 719, 0),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/3_third_layer/2.png', 719, 0),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/2_second_layer/2.png', 719, 0),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/1_first_layer/2.png', 719, 0),

        new BackgroundObject('img_pollo_locco/img/5_background/layers/air.png', 719*2, 0),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/3_third_layer/1.png', 719*2, 0),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/2_second_layer/1.png', 719*2, 0),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/1_first_layer/1.png', 719*2, 0),

        new BackgroundObject('img_pollo_locco/img/5_background/layers/air.png', 719*3, 0),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/3_third_layer/2.png', 719*3, 0),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/2_second_layer/2.png', 719*3, 0),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/1_first_layer/2.png', 719*3, 0),

    ],
    [
        new Coin(260, 310),
        new Coin(420, 230),
        new Coin(580, 310),
        new Coin(760, 230),
        new Coin(920, 310)
    ],
    [
        new Bottle(150, 365),
        new Bottle(340, 365),
        new Bottle(530, 365),
        new Bottle(730, 365),
        new Bottle(910, 365),
        new Bottle(1080, 365),
        new Bottle(1200, 365),
        new Bottle(1340, 365)
    ]
);
}
