// --- MODIFICA QUESTE LOGICHE NEL TUO CODICE ---

function aggiornaJackpot() {
    // Obiettivo Solana alzato a 100.000 per sicurezza visti i 1000 blocchi dei livelli alti
    let solanaGoal = 100000; 
    let progress = Math.min(100, Math.floor((_s / solanaGoal) * 100));
    
    // Cambia colore in base alla vicinanza: Bianco -> Giallo -> Verde -> Rosso
    let color = '#ffffff';
    if (progress > 50) color = '#ffff00';
    if (progress > 80) color = '#00ff00';
    if (progress > 95) color = '#ff0000'; // Fase critica
    
    jackpotText.setText('MEGA JACKPOT PROGRESS: ' + progress + '%');
    jackpotText.setFill(color);
}

// Nella collisione con i cubetti, rendi i punti progressivi
this.physics.add.collider(pallina, cubetti, (p, c) => {
    c.destroy();
    
    // Punti esponenziali: i primi livelli danno quasi nulla, 
    // il vero punteggio si fa quando la pallina è una scheggia
    let puntiBase = 10;
    _s += puntiBase * Math.pow(_lvl, 1.5); 
    
    scoreText.setText('SCORE: ' + Math.floor(_s));
    aggiornaJackpot.call(this);
    if (cubetti.countActive() === 0) prossimoLivello.call(this);
});

// Modifica nella generazione livelli per aumentare la densità
function generaLivello() {
    cubetti.clear(true, true);
    // Più sali di livello, più i blocchi diventano piccoli (fino a 10px)
    let size = Math.max(10, 30 - (_lvl * 2)); 
    let rows = 4 + (_lvl * 2); // Le righe aumentano molto più velocemente
    let cols = Math.floor(400 / (size + 3));

    for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
            // Algoritmo di interferenza: crea buchi e corridoi difficili
            let noise = Math.sin(i * 0.5) * Math.cos(j * 0.5 * _lvl);
            if (noise > -0.3) {
                let b = this.add.rectangle(40 + (i * (size + 3)), 100 + (j * (size/2 + 3)), size, size/2, 0x000000);
                b.setStrokeStyle(1, 0xffffff);
                cubetti.add(b);
            }
        }
    }
}