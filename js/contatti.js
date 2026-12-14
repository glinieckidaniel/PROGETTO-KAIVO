
const formContatti = document.getElementById('form-contatti');
grazie = document.getElementById('grazie');
const testoGrazie = document.getElementById('testo-grazie');

formContatti.addEventListener('submit', evento => { 
    evento.preventDefault(); 

    const campoNome = document.getElementById('nome'); 
    const campoEmail = document.getElementById('email'); 
    const campoMessaggio = document.getElementById('messaggio'); 
    
    const nome = campoNome.value.trim(); 
    const email = campoEmail.value.trim(); 
    const testo = campoMessaggio.value.trim(); 
    let giusto = true; 
    
        if (!nome) { 
        segnaErrore(campoNome, 'Errore! Scrivi il tuo nome'); 
        giusto = false; 
    } 
        
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { 
            segnaErrore(campoEmail, 'Errore! Email non valida'); 
            giusto = false; } 

            if (!testo) { 
                segnaErrore(campoMessaggio, 'Errore! Scrivi un messaggio'); 
                giusto = false; } 

            if (!giusto) { 
                return; 
            } 
            

                const primoNome = nome.split(' ')[0]; 
                const nomeGiusto = primoNome.charAt(0).toUpperCase() + primoNome.slice(1); 
                testoGrazie.textContent = 'Grazie ' + nomeGiusto + '! Ti risponderemo presto a ' + email + '.'; 
                grazie.showModal(); 
                formContatti.reset(); 
            });
