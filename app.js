const OLLAMA_URL = 'http://localhost:11434/api/generate';

async function consultarOllama(modelo, prompt) {
    try {
        const response = await fetch(OLLAMA_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: modelo,
                prompt: prompt,
                stream: false
            })
        });

        if (!response.ok) throw new Error(`Error en ${modelo}: ${response.statusText}`);
        
        const data = await response.json();
        return data.response;
    } catch (error) {
        console.error("Error detallado:", error);
        return `Error: No se pudo conectar con el modelo ${modelo}. Verifica que Ollama esté corriendo.`;
    }
}

function actualizarPaso(n, estado) {
    const el = document.getElementById(`step${n}`);
    if (!el) return;
    
    if (estado === 'loading') {
        el.className = 'step active';
        el.innerHTML = `<span class="loader"></span> Procesando...`;
    } else if (estado === 'ok') {
        el.className = 'step completed';
        el.innerHTML = `✓ Completado`;
    }
}

async function startOrchestration() {
    console.log("Iniciando orquestación..."); // Para ver en F12 que el botón funciona
    
    const lang = document.getElementById('language').value;
    const topic = document.getElementById('topic').value || "Conceptos de programación";
    const mText = document.getElementById('modelText').value;
    const mCode = document.getElementById('modelCode').value;
    const btn = document.getElementById('btnGenerate');
    const btnExport = document.getElementById('btnExport');

    // UI Inicial
    btn.disabled = true;
    btn.innerText = "GENERANDO...";
    btnExport.style.display = 'none';
    document.getElementById('labelModelText').textContent = mText;
    document.getElementById('labelModelCode').textContent = mCode;
    
    // Reset de la interfaz
    for(let i=1; i<=4; i++) document.getElementById(`step${i}`).className = 'step';
    document.getElementById('outputDoc').innerHTML = '<p class="placeholder-text"><span class="loader"></span> El redactor está trabajando...</p>';
    document.getElementById('outputCode').innerHTML = '<p class="placeholder-text"><span class="loader"></span> El programador está trabajando...</p>';

    // Prompts
    const promptDoc = `Explica el concepto de "${topic}" en el lenguaje ${lang}. Usa párrafos cortos y lenguaje técnico profesional.`;
    const promptCode = `Escribe un código de ejemplo profesional sobre "${topic}" en ${lang}. No des explicaciones, solo el código fuente.`;

    actualizarPaso(1, 'ok');
    actualizarPaso(2, 'loading');
    actualizarPaso(3, 'loading');

    try {
        // Llamada en paralelo
        const [respuestaTexto, respuestaCodigo] = await Promise.all([
            consultarOllama(mText, promptDoc),
            consultarOllama(mCode, promptCode)
        ]);

        // Renderizado Texto
        actualizarPaso(2, 'ok');
        document.getElementById('outputDoc').innerHTML = `<div class="fade-in">${formatText(respuestaTexto)}</div>`;
        
        // Renderizado Código
        actualizarPaso(3, 'ok');
        const cleanCode = respuestaCodigo.replace(/```[a-z]*\n?/gi, '');
        const langClass = `language-${lang.toLowerCase()}`;
        document.getElementById('outputCode').innerHTML = `<div class="fade-in"><pre><code class="${langClass}">${escapeHTML(cleanCode)}</code></pre></div>`;
        
        // Aplicar colores de Prism
        if (window.Prism) Prism.highlightAll();

        actualizarPaso(4, 'ok');
        btnExport.style.display = 'block';

    } catch (err) {
        console.error("Fallo general:", err);
        alert("Ocurrió un error al conectar con la IA.");
    } finally {
        btn.disabled = false;
        btn.innerText = "EJECUTAR";
    }
}

function formatText(txt) {
    return txt.split('\n\n').map(p => `<p style="margin-bottom:15px">${p.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>')}</p>`).join('');
}

function escapeHTML(str) {
    return str.replace(/[&<>"']/g, m => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
    })[m]);
}

function exportarMarkdown() {
    const topic = document.getElementById('topic').value || "Concepto";
    const doc = document.getElementById('outputDoc').innerText;
    const code = document.getElementById('outputCode').innerText;
    const contenidoMd = `# ${topic}\n\n${doc}\n\n\`\`\`\n${code}\n\`\`\``;
    const blob = new Blob([contenidoMd], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${topic}.md`;
    a.click();
}