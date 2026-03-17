$(document).ready(function() {
    setInterval(function() {
        let currentTime = new Date();
        
        $("#hrs").text((currentTime.getHours() < 10 ? "0" : "") + currentTime.getHours());
        $("#min").text((currentTime.getMinutes() < 10 ? "0" : "") + currentTime.getMinutes());
        $("#sec").text((currentTime.getSeconds() < 10 ? "0" : "") + currentTime.getSeconds());
    }, 1000);
});