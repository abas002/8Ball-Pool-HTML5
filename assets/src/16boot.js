var _parent;
_parent = "mygame";

var game = new Phaser.Game(1920, 1080, Phaser.CANVAS, _parent, {}, true);
var projectInfo = new Object();
Sound.on = true;
projectInfo.alertSent = false;
projectInfo.tutorialPlayed = false;

var bootState = {
    init: function() {
        window.famobi_analytics.trackScreen("SCREEN_SPLASH");
        
        Math.min(fenster.innerWidth, document.documentElement.clientWidth);
        Math.min(fenster.innerHeight, document.documentElement.clientHeight);
        
        document.getElementsByTagName("body")[0].style.backgroundColor = "black";
        document.getElementsByTagName("body")[0].style.backgroundImage = "url(assets/img/bgLarge.png)";
        document.getElementsByTagName("body")[0].style.backgroundPosition = "center";
        document.getElementsByTagName("body")[0].style.backgroundSize = "cover";
        document.getElementsByTagName("body")[0].style.margin = 0;
        document.getElementsByTagName("body")[0].style.padding = 0;
        
        document.getElementById("mygame").style.maxWidth = "100%";
        document.getElementById("mygame").style.maxHeight = "100%";
        
        if (game.device.desktop) {
            if (game.device.firefox) {
                document.getElementsByTagName("body")[0].style.margin = 0;
                document.getElementsByTagName("body")[0].style.padding = 0;
                document.getElementById("mygame").style.width = "99vw";
                document.getElementById("mygame").style.height = "99vh";
                document.getElementById("mygame").style.margin = 0;
            } else {
                game.scale.pageAlignHorizontally = true;
            }
        } else {
            document.getElementById("mygame").style.minHeight = "100%";
        }
        
        game.time.advancedTiming = true;
        game.scale.windowConstraints.bottom = "visual";
        game.scale.pageAlignVertically = true;
        game.scale.scaleMode = Phaser.ScaleManager.SHOW_ALL;
        game.input.maxPointers = 1;
        game.stage.disableVisibilityChange = famobi.hasFeature("external_focus");
    },
    
    preload: function() {
        this.load.image("title", "assets/img/title.png");
        this.load.image("rack", "assets/img/rack.png");
        this.load.image("loaderBase", "assets/img/loaderBase.png");
        this.load.image("loaderFill", "assets/img/loaderFill.png");
        this.load.image("loaderHighlight", "assets/img/loaderHighlight.png");
    },
    
    create: function() {
        game.state.start("load");
    }
};

game.state.add("load", loadState);
game.state.add("mainMenu", menuState);
game.state.add("play", playState);
game.state.add("boot", bootState);
game.state.start("boot");
