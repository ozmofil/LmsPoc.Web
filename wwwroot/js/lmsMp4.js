// wwwroot/js/lmsMp4.js

(function () {

    let lastMilestone = 0;
    let logIntervalId = null;
    let isCompleted = false;

    function formatIsoDuration(seconds) {
        return `PT${Math.floor(seconds)}S`;
    }

    function buildResultObject(player) {
        if (!player || !player.duration || isNaN(player.duration)) return null;

        const progress = Math.floor((player.currentTime / player.duration) * 100);

        return {
            duration: formatIsoDuration(player.currentTime),
            progress: progress,
            completion: progress >= 90
        };
    }

    function buildStatementObject(config, player) {
        const userId = document.getElementById("mp4-userId")?.value || "";
        const verb = document.getElementById("mp4-verb")?.value || "";
        const contentId = document.getElementById("mp4-contentId")?.value || "";
        const context = document.getElementById("mp4-context")?.value || "";

        const resultObj = buildResultObject(player);

        return {
            actor: userId,
            verb: verb,
            object: contentId,
            context: context,
            result: resultObj,
            contentType: config.contentType,
            timestamp: new Date().toISOString()
        };
    }

    function updateJsonPreview(config, player) {
        const statement = buildStatementObject(config, player);
        const preview = document.getElementById("mp4-json-preview");
        if (!preview) return;

        preview.textContent = JSON.stringify(statement, null, 2);
    }

    async function sendStatement(config, player) {
        const statement = buildStatementObject(config, player);

        const payload = {
            userId: statement.actor,
            verb: statement.verb,
            contentType: config.contentType,
            contentId: statement.object,
            context: statement.context,
            result: statement.result        // burada object gidiyor
        };

        const response = await fetch(config.apiBaseUrl + "/statement", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        document.getElementById("mp4-json-preview").textContent = data.statementJson;
        await loadLogs(config);
    }

    async function loadLogs(config) {
        const logsContainer = document.getElementById("mp4-logs");
        const response = await fetch(config.apiBaseUrl + "/logs?contentType=Mp4");
        const logs = await response.json();

        if (!logs.length) {
            logsContainer.innerHTML = "<p>Henüz log yok.</p>";
            return;
        }

        let html = `<table class="table table-sm table-bordered">
    <thead>
        <tr>
            <th style="width:200px">Zaman</th>
            <th>Statement JSON</th>
        </tr>
    </thead>
    <tbody>`;

        logs.forEach(l => {
            const date = new Date(l.createdAt).toLocaleString();
            const prettyJson = JSON.stringify(JSON.parse(l.statementJson), null, 2);

            html += `<tr>
            <td>${date}</td>
            <td><pre class="mb-0 bg-light p-2">${prettyJson}</pre></td>
        </tr>`;
        });

        html += "</tbody></table>";
        logsContainer.innerHTML = html;
    }


    function startAutoLogging(config, player) {
        if (logIntervalId != null) return; // zaten çalışıyorsa yenisini başlatma

        logIntervalId = window.setInterval(() => {
            // her 5 sn'de bir o anki result ile log at
            sendStatement(config, player);
        }, 5000);
    }

    function stopAutoLogging() {
        if (logIntervalId != null) {
            window.clearInterval(logIntervalId);
            logIntervalId = null;
        }
    }

    function wireVideoTracking(config, player) {
        const verb = document.getElementById("mp4-verb");
        if (!player || !verb) return;

        player.addEventListener("timeupdate", () => {
            const progress = Math.floor((player.currentTime / player.duration) * 100);

            let milestone = 0;
            if (progress >= 90) milestone = 100;
            else if (progress >= 75) milestone = 75;
            else if (progress >= 50) milestone = 50;
            else if (progress >= 25) milestone = 25;

            if (milestone > lastMilestone) {
                lastMilestone = milestone;

                if (milestone === 100) {
                    verb.value = "completed";
                    isCompleted = true;
                } else {
                    verb.value = "progressed";
                }

                updateJsonPreview(config, player);
            }
        });

        player.addEventListener("play", () => {
            // Baştan oynatılıyorsa milestone'ları resetle
            if (player.currentTime === 0) {
                lastMilestone = 0;
                isCompleted = false;
            }

            if (!isCompleted) {
                verb.value = "played";
            }

            updateJsonPreview(config, player);
            startAutoLogging(config, player);
        });

        player.addEventListener("pause", () => {
            // Eğer video tamamlandıysa pause event'i verb'i bozmasın
            if (!isCompleted) {
                verb.value = "paused";
                updateJsonPreview(config, player);
            }
            stopAutoLogging();
        });

        player.addEventListener("ended", () => {
            isCompleted = true;
            stopAutoLogging();

            verb.value = "completed";
            updateJsonPreview(config, player);

            // son durum (completion:true içeren result) ile ekstra log
            sendStatement(config, player);
        });
    }

    function wireFormEvents(config, player) {
        const ids = ["mp4-userId", "mp4-verb", "mp4-contentId", "mp4-context"];

        ids.forEach(id => {
            const el = document.getElementById(id);
            if (!el) return;

            el.addEventListener("input", () => updateJsonPreview(config, player));
            el.addEventListener("change", () => updateJsonPreview(config, player));
        });

        const sendBtn = document.getElementById("mp4-send-btn");
        if (sendBtn) {
            sendBtn.addEventListener("click", function (e) {
                e.preventDefault();
                sendStatement(config, player);
            });
        }
    }

    window.LmsMp4 = {
        init: function (config) {
            const player = document.getElementById("mp4-player");
            if (!player) {
                console.error("mp4-player bulunamadı");
                return;
            }

            wireVideoTracking(config, player);
            wireFormEvents(config, player);

            updateJsonPreview(config, player);
            loadLogs(config);
        }
    };
})();
