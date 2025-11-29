var Sound = new function() {
    this.on = true;
    this.master = this.on;
    this.slave = this.on;
    
    this.setMasterMute = (e = false) => {
        this.master = !e;
        this.updateMute();
    };
    
    this.setMute = (e = false) => {
        this.slave = !e;
        this.updateMute();
    };
    
    this.updateMute = () => {
        this.on = this.master && this.slave;
    };
};

Sound.Play = function(e, t) {
    if (void 0 === t) {
        t = 1;
    }
    if (Sound.on) {
        new Phaser.Sound(game, e, t).play();
    }
};

Sound.createNewAudioContext = function() {
    game.sound.context = new AudioContext();
    game.sound.masterGain.disconnect();
    game.sound.masterGain = game.sound.context.createGain();
    game.sound.masterGain.connect(game.sound.context.destination);
};

Sound.checkAudioContext = function() {
    if (this.isSuspended()) {
        this.startCheckingSuspended();
    }
    const e = game.sound.context.currentTime;
    setTimeout((() => {
        const t = game.sound.context.currentTime;
        if (e === t) {
            this.createNewAudioContext();
        }
    }), 1000);
};

Sound.startCheckingSuspended = function() {
    clearInterval(this.intervalId);
    this.intervalId = setInterval((() => {
        if (this.isSuspended()) {
            game.sound.context.resume();
        } else {
            clearInterval(this.intervalId);
        }
    }), 1000);
};

Sound.isSuspended = function() {
    return game.sound.usingWebAudio && "suspended" === game.sound.context.state;
};

setInterval(Sound.checkAudioContext.bind(Sound), 1000);
