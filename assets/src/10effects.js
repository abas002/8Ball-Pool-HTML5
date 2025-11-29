var Stars = function(a, e) {
    var t = playState.gameInfo;
    var n = game.add.emitter(a, e, 100);
    n.makeParticles("bonusStar");
    n.maxParticleScale = 0.2;
    n.setAlpha(0.3, 0, 2000);
    t.gameCanvas.addChild(n);
    n.start(true, 1000, null, 10);
    
    var d = game.add.tween(n);
    d.to({alpha: 0}, 2000);
    d.onComplete.add((function() {
        if (n) {
            n.destroy();
        }
    }), this);
    d.start();
};

function createBonusText(a, e, t, n, d, l, o) {
    game.time.events.add(Phaser.Timer.SECOND * a, (function() {
        var a = playState.gameInfo;
        if (1 == o) {
            Sound.Play("ding", 1);
        }
        var r = new Phaser.BitmapText(game, n, d, t, e, l);
        a.gameCanvas.addChild(r);
        if (!a.landscape) {
            r.angle = 90;
        }
        r.anchor = new Point(0.5, 0.5);
        
        var s = game.add.tween(r);
        if (a.landscape) {
            s.to({alpha: 0, y: d - 40}, 2000);
        } else {
            s.to({alpha: 0, x: n + 40}, 2000);
        }
        s.onComplete.add((function() {
            a.gameCanvas.removeChild(r);
            r = null;
        }), this);
        s.start();
    }), this);
}
