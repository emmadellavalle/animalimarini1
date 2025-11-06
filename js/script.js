// Funzione per cambiare lo stile del sito
function cambiaStile() {
    let tema = document.getElementById("tema");  // Prende l'elemento <link> con id "tema"

    // Controlla se il file CSS attualmente attivo è stile1.css
    if (tema.getAttribute("href") == "css/stile1.css") {
        tema.setAttribute("href", "css/stile2.css");  // Cambia al tema stile2.css
    } else {
        tema.setAttribute("href", "css/stile1.css");  // Torna al tema stile1.css
    }
}

// Funzione chiamata alla submission del form
function saluta() {

    // --- Sezione per il campo "Nome" ---
    // Prende il valore dell'input con id "nome"
    let nome = document.getElementById("nome").value;

    // Mostra un saluto se il campo non è vuoto o fatto solo di spazi
    if (nome.trim() !== "") {
        alert("Ciao " + nome + "!");  // Mostra il saluto
    }

    // --- Sezione per le checkbox degli animali preferiti ---
    // Seleziona tutte le checkbox con name="animale" che sono selezionate
    let animali = Array.from(document.querySelectorAll('input[name="animale"]:checked'));

    // Se è stata selezionata almeno una checkbox
    if (animali.length > 0) {
        // Crea una stringa separata da virgola con i valori selezionati
        let listaAnimali = animali.map(a => a.value).join(", ");
        alert("Hai selezionato: " + listaAnimali);  // Mostra la lista di animali scelti
    } else {
        alert("Non hai selezionato alcun animale 😕"); // Nessuna selezione
    }

    // --- Sezione per il commento ---
    // Prende il valore dell'area di testo
    let commento = document.getElementById("commento").value;

    // Mostra l'alert con il commento inserito
    alert("Grazie del tuo commento!\n\n\"" + commento + "\"");

    // --- Reset del form ---
    // Ripulisce il contenuto del form dopo che è stato inviato
    document.querySelector("form").reset();
}
