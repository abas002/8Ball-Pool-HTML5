function updateTimer() {
    var t = playState.gameInfo;
    if (t.timerStarted && 0 == projectInfo.tutorial) {
        t.time++;
        var e = Math.floor(t.time / 60);
        var a = Math.floor(e / 60);
        var i = Math.ceil(e % 60);
        var n = i.toString();
        if (i < 10) {
            n = "0" + i.toString();
        }
        t.timerText.text = a.toString() + ":" + n;
    }
}

function startTimer() {
    playState.gameInfo.time = 0;
}

function endTimer() {
    var t = playState.gameInfo;
    if (1 == t.gameRunning) {
        t.timerText.scale = new Point(0.5, 0.5);
        t.timerText.text = "";
        t.gameOver = true;
    }
}

function increaseTime() {
    playState.gameInfo.timeRemaining += 600;
}
