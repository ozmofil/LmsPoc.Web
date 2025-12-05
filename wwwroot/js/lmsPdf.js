// wwwroot/js/lmsPdf.js

(function () {

    function buildStatementObject(config) {
        const userId = document.getElementById("pdf-userId")?.value || "";
        const verb = document.getElementById("pdf-verb")?.value || "";
        const contentId = document.getElementById("pdf-contentId")?.value || "";
        const context = document.getElementById("pdf-context")?.value || "";

        // Şimdilik result yok, ileride scroll takibi ekleyebiliriz
        const resultObj = null;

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

    function updateJsonPreview(config) {
        const statement = buildStatementObject(config);
        const preview = document.getElementById("pdf-json-preview");
        if (!preview) return;

        preview.textContent = JSON.stringify(statement, null, 2);
    }

    async function sendStatement(config) {
        const statement = buildStatementObject(config);

        const payload = {
            userId: statement.actor,
            verb: statement.verb,
            contentType: config.contentType,
            contentId: statement.object,
            context: statement.context,
            result: statement.result
        };

        const response = await fetch(config.apiBaseUrl + "/statement", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        document.getElementById("pdf-json-preview").textContent = data.statementJson;
        await loadLogs(config);
    }

    async function loadLogs(config) {
        const logsContainer = document.getElementById("pdf-logs");
        const response = await fetch(config.apiBaseUrl + "/logs?contentType=Pdf");
        const logs = await response.json();

        if (!logs.length) {
            logsContainer.innerHTML = "<p>Henüz log yok.</p>";
            return;
        }

        let html = `<table class="table table-sm table-bordered">
            <thead><tr>
                <th style="width:200px">Zaman</th>
                <th>Statement JSON</th>
            </tr></thead><tbody>`;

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

    window.LmsPdf = {
        init: function (config) {
            document.getElementById("pdf-send-btn")
                .addEventListener("click", e => {
                    e.preventDefault();
                    sendStatement(config);
                });

            ["pdf-userId", "pdf-verb", "pdf-contentId", "pdf-context"].forEach(id => {
                const el = document.getElementById(id);
                if (!el) return;

                el.addEventListener("input", () => updateJsonPreview(config));
                el.addEventListener("change", () => updateJsonPreview(config));
            });

            updateJsonPreview(config);
            loadLogs(config);
        }
    };
})();
