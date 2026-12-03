const weddingDate = new Date("December 19, 2026 10:00:00").getTime();

const countdown = setInterval(function() {

    const now = new Date().getTime();

    const distance = weddingDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60))
        / (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60))
        / 1000
    );

    document.getElementById("countdown").innerHTML =

'<div class="count-box">'+days+'<br><span>Days</span></div>' +

'<div class="count-box">'+hours+'<br><span>Hours</span></div>' +

'<div class="count-box">'+minutes+'<br><span>Minutes</span></div>' +

'<div class="count-box">'+seconds+'<br><span>Seconds</span></div>';

}, 1000);

const openBtn = document.getElementById('openInviteBtn');

if(openBtn){

    openBtn.addEventListener('click',()=>{

        document.getElementById('welcomeScreen').style.display='none';

        document.getElementById('mainContent').style.display='block';

        const music = document.getElementById('bgMusic');

        music.play();

    });

}
