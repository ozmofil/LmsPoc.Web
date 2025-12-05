(function () {

    let progress = 0;

    window.PdfTracker = {
        init: function () {
            document.addEventListener("scroll", () => {
                const scrolled =
                    window.scrollY + window.innerHeight;
                const total =
                    document.documentElement.scrollHeight;

                progress = Math.min(
                    100,
                    Math.floor((scrolled / total) * 100)
                );
            });
        },
        getResult: function () {
            return {
                progress,
                completion: progress >= 95
            };
        }
    };
})();
