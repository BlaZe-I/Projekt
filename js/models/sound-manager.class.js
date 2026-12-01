class SoundManager {
    music = new Audio('audio/music.wav');
    sounds = {
        jump: new Audio('audio/jump.wav'),
        coin: new Audio('audio/coin.wav'),
        bottle: new Audio('audio/bottle.wav'),
        throw: new Audio('audio/throw.wav'),
        hurt: new Audio('audio/hurt.wav'),
        hit: new Audio('audio/hit.wav'),
        win: new Audio('audio/win.wav'),
        lose: new Audio('audio/lose.wav')
    };
    muted = false;

    constructor() {
        this.music.loop = true;
        this.music.volume = 0.18;
        Object.values(this.sounds).forEach(sound => sound.volume = 0.35);
    }

    start() {
        this.music.play().catch(() => {});
    }

    play(name) {
        let sound = this.sounds[name];
        sound.currentTime = 0;
        sound.play().catch(() => {});
    }

    toggle() {
        this.muted = !this.muted;
        this.music.muted = this.muted;
        Object.values(this.sounds).forEach(sound => sound.muted = this.muted);
    }

    stop() {
        this.music.pause();
        this.music.currentTime = 0;
    }
}
