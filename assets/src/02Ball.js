var Ball = function(t, s) {
    var h;
    this.ballRotation = new Array(1, 0, 0, 0);
    this.rX = 0;
    this.rY = 0;
    this.rZ = 0;
    this.circRad = 0;
    this.ballCanvas;
    this.ball;
    this.canvas;
    this.spot;
    this.spotHolder;
    this._mask;
    this.shading;
    this.highlightCanvas;
    this.highlight;
    this.ballColor;
    this.ballType;
    this.circRad = t;
    
    if (s <= 8) {
        this.ballType = 0;
        h = "solidsSpriteSheet";
    } else {
        this.ballType = 1;
        h = "ballSpriteSheet" + String(s);
    }
    
    Phaser.Group.call(this, game, this, "ball");
    
    this.sprite = new Phaser.Sprite(game, 0, 0, h);
    this.sprite.width = 2 * this.circRad;
    this.sprite.height = 2 * this.circRad;
    this.sprite.anchor = new Phaser.Point(0.5, 0.5);
    this.addChild(this.sprite);
    
    if (1 != this.ballType) {
        this.sprite.frame = s;
    }
    
    this.spotHolder = new Phaser.Group(game, this, "spotHolder");
    this.spot = new Phaser.Sprite(game, 0, 0, "spotSpriteSheet");
    this.spot.anchor = new Phaser.Point(0.5, 0.5);
    this.spotHolder.addChild(this.spot);
    this.spot.frame = s;
    this.spot.alpha = 1;
    
    this.shade = new Phaser.Sprite(game, 0, 0, "shade");
    this.addChild(this.shade);
    this.shade.anchor = new Point(0.5, 0.5);
    this.shade.width = 2.1 * t;
    this.shade.height = 2.1 * t;
    
    this.updateRotation(10 * Math.random() - 5, 10 * Math.random() - 5, 10 * Math.random() - 5);
};

Ball.prototype = Object.create(Phaser.Group.prototype);
Ball.prototype.constructor = Ball;

Ball.prototype.updateRotation = function(t, s, h) {
    var i = -t;
    var a = h;
    var o = s;
    var r = Math.sqrt(i * i + a * a + o * o);
    
    if (r > 0.01) {
        this.ballRotation = this.rotateQuat(this.ballRotation, a / r, i / r, o / r, r / this.circRad);
        this.ballRotation = this.normalize(this.ballRotation);
        this.renderBall(this.ballRotation);
    }
};

Ball.prototype.renderBall = function(t) {
    var s = t[0];
    var h = t[1];
    var i = t[2];
    var a = t[3];
    var o = Math.atan2(2 * s * a - 2 * h * i, 1 - 2 * s * s - 2 * i * i) + Math.PI;
    var r = Math.asin(2 * h * s + 2 * i * a) + Math.PI;
    var e = Math.atan2(2 * h * a - 2 * s * i, 1 - 2 * h * h - 2 * i * i) + Math.PI;
    var l = h * s + i * a;
    
    if (!(l > 0.499 || l < -0.499)) {
        this.angle = 180 / Math.PI * o;
        this.shade.angle = -this.angle;
        
        if (1 == this.ballType) {
            var p = (r - 0.5 * Math.PI) / Math.PI;
            this.sprite.frame = 41 - Math.round(41 * p);
        }
        
        this.spotHolder.x = 0;
        this.spotHolder.y = 0;
        this.spotHolder.angle = 0;
        this.spot.x = 0;
        this.spot.y = 0;
        this.spot.angle = 0;
        this.spot.width = 1 * this.circRad;
        this.spot.height = 1 * this.circRad;
        
        if (r < Math.PI / 2 || r > 3 * Math.PI / 2) {
            if (e > Math.PI / 2 && e < 3 * Math.PI / 2) {
                this.spotHolder.y = this.circRad * Math.cos(e) * Math.sin(r);
                this.spotHolder.x = this.circRad * Math.sin(e);
            } else {
                this.spotHolder.y = -this.circRad * Math.cos(e) * Math.sin(r);
                this.spotHolder.x = -this.circRad * Math.sin(e);
            }
        } else {
            if (e > Math.PI / 2 && e < 3 * Math.PI / 2) {
                this.spotHolder.y = -this.circRad * Math.cos(e) * Math.sin(r);
                this.spotHolder.x = -this.circRad * Math.sin(e);
            } else {
                this.spotHolder.y = this.circRad * Math.cos(e) * Math.sin(r);
                this.spotHolder.x = this.circRad * Math.sin(e);
            }
        }
        
        var n = Math.sqrt(this.spotHolder.x * this.spotHolder.x + this.spotHolder.y * this.spotHolder.y) / this.circRad;
        var d = Math.cos(n * Math.PI / 2);
        var c = Math.atan2(this.spotHolder.y, this.spotHolder.x);
        
        this.spotHolder.scale = new Point(1, d);
        this.spotHolder.angle = 180 / Math.PI * c + 90;
        this.spot.angle = -this.spotHolder.angle;
        this.spot.alpha = d + 0.2;
    }
};

Ball.prototype.rotateQuat = function(t, s, h, i, a) {
    var o = Math.sqrt(s * s + h * h + i * i);
    var r = s / o;
    var e = h / o;
    var l = i / o;
    var p = Math.sin(0.5 * a);
    var n = r * p;
    var d = e * p;
    var c = l * p;
    var M = Math.cos(0.5 * a);
    var P = t[0];
    var y = t[1];
    var H = t[2];
    var R = t[3];
    var g = P * M + y * c - H * d + R * n;
    var b = -P * c + y * M + H * n + R * d;
    var u = P * d - y * n + H * M + R * c;
    var m = -P * n - y * d - H * c + R * M;
    var w = new Array();
    w[0] = g;
    w[1] = b;
    w[2] = u;
    w[3] = m;
    return w;
};

Ball.prototype.normalize = function(t) {
    var s = Math.sqrt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2] + t[3] * t[3]);
    var h = new Array();
    h[0] = t[0] / s;
    h[1] = t[1] / s;
    h[2] = t[2] / s;
    h[3] = t[3] / s;
    return h;
};
