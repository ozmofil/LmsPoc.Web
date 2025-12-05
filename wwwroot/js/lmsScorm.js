// wwwroot/js/lmsScorm.js

(function () {

    function buildStatementObject(config) {
        const userId = document.getElementById("scorm-userId")?.value || "";
        const verb = document.getElementById("scorm-verb")?.value || "";
        const contentId = document.getElementById("scorm-contentId")?.value || "";
        const context = document.getElementById("scorm-context")?.value || "";

        const resultObj = null; // ileride SCORM status'tan doldurabiliriz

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
        const preview = document.getElementById("scorm-json-preview");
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

        document.getElementById("scorm-json-preview").textContent = data.statementJson;
        await loadLogs(config);
    }

    async function loadLogs(config) {
        const logsContainer = document.getElementById("scorm-logs");
        const response = await fetch(config.apiBaseUrl + "/logs?contentType=Scorm");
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

    window.LmsScorm = {
        init: function (config) {
            document.getElementById("scorm-send-btn")
                .addEventListener("click", e => {
                    e.preventDefault();
                    sendStatement(config);
                });

            ["scorm-userId", "scorm-verb", "scorm-contentId", "scorm-context"].forEach(id => {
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
