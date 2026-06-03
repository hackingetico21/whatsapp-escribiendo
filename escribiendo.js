async function bromaConBackspace() {
    const main = document.querySelector("#main");
    const textarea = main.querySelector(`div[contenteditable="true"]`);
    
    if(!textarea) throw new Error("No hay una conversación abierta");
    
    const frase = "Mira, esto es importante... No sé cómo decírtelo...";
    let activo = true;
    
    async function escribir(texto) {
        textarea.focus();
        document.execCommand('insertText', false, texto);
        textarea.dispatchEvent(new Event('change', { bubbles: true }));
        console.log("✍️ Escrito");
    }
    
    async function borrarConBackspace() {
        textarea.focus();
        let longitud = textarea.innerText.length;
        
        for(let i = 0; i < longitud; i++) {
            if(!activo) break;
            document.execCommand('delete', false, null);
            textarea.dispatchEvent(new Event('change', { bubbles: true }));
            await new Promise(r => setTimeout(r, 30));
        }
        console.log("🗑️ Borrado completo");
    }
    
    console.log("🎭 Broma iniciada");
    
    while(activo) {
        await escribir(frase);
        await new Promise(r => setTimeout(r, 2000));
        await borrarConBackspace();
        await new Promise(r => setTimeout(r, 1500));
    }
}

bromaConBackspace();
