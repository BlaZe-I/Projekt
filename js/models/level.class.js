class Level{
    enemis;
    clouds;
    backgroundObjects;
    coins;
    bottles;
    level_end_x = 1600;

    constructor(enemis, clouds,backgroundObjects, coins, bottles){
        this.enemis = enemis;
        this.clouds = clouds;
        this.backgroundObjects = backgroundObjects;
        this.coins = coins;
        this.bottles = bottles;
    }
}