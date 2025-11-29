function onContact(e) {
    var t, o = playState.gameInfo;
    var a = e;
    var l = a.ball;
    var i = new Object();
    
    i.position = l.position;
    i.targetPosition = a.target.position;
    i.velocity = a.ballVelocity;
    i.collisionType = a.collisionType;
    i.screw = l.screw;
    
    if ("ball" == a.collisionType) {
        i.target = a.target;
        i.targetVelocity = a.targetVelocity;
        i.deltaScrew = a.deltaScrew;
    }
    
    i.type = a.collisionType;
    
    if ("ball" == a.collisionType) {
        l.contactArray.push(i);
        if (0 == o.trial) {
            t = i.velocity.minus(i.targetVelocity).magnitude / 6000;
            if (t > 1) {
                t = 1;
            }
            Sound.Play("ballHit", t);
        }
    }
    
    if ("line" != a.collisionType && "vertex" != a.collisionType) {
        // Not line or vertex collision
    } else {
        l.contactArray.push(i);
        if (0 == o.trial) {
            t = a.normalVelocity.magnitude / 3000;
            if (t > 2) {
                t = 2;
            }
            Sound.Play("cushionHit", t);
        }
    }
    
    if ("pocket" == a.collisionType) {
        l.active = false;
        l.velocity = new Vector2D(0, 0);
        l.contactArray.push(i);
        
        if (0 == o.trial) {
            playPocketSound(a);
            playPocketAnimation(a);
            if (!projectInfo.tutorial) {
                awardBonuses(a);
            }
        }
        
        if (0 == l.id) {
            o.scratched = true;
        } else {
            o.ballsRemaining--;
        }
    }
}

function playPocketSound(e) {
    var t = e.speed / 5000;
    if (t > 1.5) {
        t = 1.5;
    }
    if (t < 0.3) {
        t = 0.3;
    }
    Sound.Play("pocketHit", t);
}

function awardBonuses(e) {
    var t = playState.gameInfo;
    
    if (0 != e.ball.id) {
        var o = e.target;
        t.numBalls--;
        t.pottedBallArray.push(e.ball.id);
        checkLevelComplete();
        t.ballPotted = true;
        
        if (1 == projectInfo.mode && "p1" == t.turn) {
            createBonusText(0, String(10 * t.multiplier), "font6", o.dropPosition.x * t.physScale, o.dropPosition.y * t.physScale, 56, false);
            game.time.events.add(1.5 * Phaser.Timer.SECOND, (function() {
                projectInfo.score += 10 * t.multiplier;
                if (projectInfo.score > t.bestScore) {
                    t.bestScore = projectInfo.score;
                    try {
                        window.famobi.localStorage.setItem("bestScore", t.bestScore);
                    } catch (e) {
                        // Error handling
                    }
                }
                t.multiplier++;
                t.multiplierText.text = "x" + t.multiplier;
                var e = game.add.tween(t.multiplierText);
                e.from({size: 42}, 2000);
                e.start();
            }), this);
        }
    } else {
        t.fouled = true;
    }
}

function checkLevelComplete() {
    if (playState.gameInfo.numBalls <= 1) {
        projectInfo.levelComplete = true;
    }
}

function playPocketAnimation(e) {
    var t = playState.gameInfo;
    
    if (0 == t.trial) {
        var o = e.ball;
        var a = e.target;
        var l = e.speed;
        
        o.pocketTweenComplete = false;
        
        if (0 != o.id) {
            o.shadow.parent.removeChild(o.shadow);
            o.shadow = null;
        } else {
            o.shadow.visible = false;
        }
        
        var i = 0.1;
        if (l < 5000) {
            i = 0.2;
        }
        if (l < 3000) {
            i = 0.3;
        }
        if (l < 2000) {
            i = 0.4;
        }
        if (l < 1000) {
            i = 0.5;
        }
        i *= 300;
        
        var n = game.add.tween(o.mc);
        n.to({x: a.dropPosition.x * t.physScale, y: a.dropPosition.y * t.physScale}, i);
        n.onComplete.add((function() {
            var e = o.mc.x;
            var a = o.mc.y;
            t.ballCanvas.removeChild(o.mc);
            t.tunnelCanvas.addChild(o.mc);
            o.mc.x = e;
            o.mc.y = a;
            c.start();
        }), this);
        n.start();
        
        var c = game.add.tween(o.mc);
        c.to({x: 0.7 * a.dropPosition.x * t.physScale, y: 0.7 * a.dropPosition.y * t.physScale}, 1.2 * i, Phaser.Easing.Linear.In);
        
        if (0 != o.id) {
            c.onComplete.add((function() {
                (function(e) {
                    if (0 != e.id) {
                        t.tunnelCanvas.removeChild(e.mc);
                        e.pocketTweenComplete = true;
                    }
                })(o);
            }), this);
        } else {
            c.onComplete.add((function() {
                t.tunnelCanvas.removeChild(o.mc);
                t.ballCanvas.addChild(o.mc);
                o.pocketTweenComplete = true;
                o.mc.visible = false;
            }), this);
        }
    }
}
