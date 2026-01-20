function play(num) {
    let audio = new Audio('sounds/' + num + '.mp3');
    audio.currentTime = 0;
    audio.play();
}