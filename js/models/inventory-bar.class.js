class InventoryBar extends StatusBar {
    amount = 0;

    constructor(type, y, maxAmount) {
        super();
        this.y = y;
        this.maxAmount = maxAmount;
        this.IMAGES = [0, 20, 40, 60, 80, 100].map(number =>
            'img_pollo_locco/img/7_statusbars/1_statusbar/' + type + '/green/' + number + '.png'
        );
        this.loadImages(this.IMAGES);
        this.setAmount(0);
    }

    setAmount(amount) {
        this.amount = amount;
        this.setPercentage(amount / this.maxAmount * 100);
    }

    draw(ctx) {
        super.draw(ctx);
        ctx.save();
        ctx.fillStyle = 'black';
        ctx.font = 'bold 16px Arial';
        ctx.fillText(this.amount, this.x + this.width + 3, this.y + 35);
        ctx.restore();
    }
}
