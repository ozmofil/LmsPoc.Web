(function () {

    let player;

    function format(seconds) {
        return `PT${Math.floor(seconds)}S`;
    }

    window.Mp4Tracker = {
        init: function () {
            player = document.getElementById("mp4-player");
        },
        getResult: function () {
            if (!player || !player.duration) return null;

            const progress = Math.floor(
                (player.currentTime / player.duration) * 100
            );

            return {
                duration: format(player.currentTime),
                progress,
                completion: progress >= 90
            };
        }
    };
})();
