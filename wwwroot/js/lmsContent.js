(function () {

    function buildStatement(config) {
        const resultProvider = config.getResult
            ? config.getResult()
            : null;

        return {
            actor: document.getElementById(config.ids.userId)?.value,
            verb: document.getElementById(config.ids.verb)?.value,
            object: document.getElementById(config.ids.contentId)?.value,
            context: document.getElementById(config.ids.context)?.value,
            result: resultProvider,
            contentType: config.contentType,
            timestamp: new Date().toISOString()
        };
    }

    function updatePreview(config) {
        const preview = document.getElementById(config.ids.preview);
        const statement = buildStatement(config);
        preview.textContent = JSON.stringify(statement, null, 2);
    }

    async function sendStatement(config) {
        const st = buildStatement(config);

        await fetch(config.apiBase + "/statement", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                userId: st.actor,
                verb: st.verb,
                contentType: st.contentType,
                contentId: st.object,
                context: st.context,
                result: st.result
            })
        });

        updatePreview(config);
        loadLogs(config);
    }

    async function loadLogs(config) {
        const container = document.getElementById(config.ids.logs);
        const resp = await fetch(
            config.apiBase + "/logs?contentType=" + config.contentType
        );

        const logs = await resp.json();

        if (!logs.length) {
            container.innerHTML = "<p>Henüz log yok.</p>";
            return;
        }

        let html = `
        <table class="table table-sm table-bordered">
        <thead><tr>
            <th style="width:200px">Zaman</th>
            <th>Statement JSON</th>
        </tr></thead><tbody>`;

        logs.forEach(l => {
            html += `
            <tr>
                <td>${new Date(l.createdAt).toLocaleString()}</td>
                <td>
                    <pre class="bg-light p-2">${JSON.stringify(
                JSON.parse(l.statementJson),
                null,
                2
            )}</pre>
                </td>
            </tr>`;
        });

        html += "</tbody></table>";
        container.innerHTML = html;
    }

    function bindCommonEvents(config) {
        Object.values(config.ids).forEach(id => {
            const el = document.getElementById(id);
            if (!el) return;

            el.addEventListener("input", () => updatePreview(config));
            el.addEventListener("change", () => updatePreview(config));
        });

        document.getElementById(config.ids.sendBtn)
            .addEventListener("click", e => {
                e.preventDefault();
                sendStatement(config);
            });
    }

    window.LmsContent = {
        init: function (config) {
            bindCommonEvents(config);
            updatePreview(config);
            loadLogs(config);
        }
    };
})();
