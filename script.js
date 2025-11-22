function showTime() {
    const now = new Date();

    let hours = addZero(now.getHours());
    let minutes = addZero(now.getMinutes());
    let seconds = addZero(now.getSeconds());

    const timeString = hours + ":" + minutes + ":" + seconds;

    document.getElementById("clock").textContent = timeString;
}

setInterval(showTime, 1000);
