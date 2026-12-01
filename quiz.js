// Les questions sont définies dans chaque page (variable "questions")
let questionsActuelles = [];

// 1. Affiche le quiz quand on clique sur "Start Quiz"
function lancerQuiz(questions) {
    questionsActuelles = questions;
    document.getElementById('btn-start').style.display = 'none';

    const zone = document.getElementById('quiz');
    zone.style.display = 'block';

    let html = '<h2 class="quiz-titre">Quiz : ' + questions.length + ' questions</h2>';

    questions.forEach((q, i) => {
        html += '<div class="question"><p>' + (i + 1) + '. ' + q.question + '</p>';
        q.options.forEach((option, j) => {
            html += '<label><input type="radio" name="q' + i + '" value="' + j + '"> ' + option + '</label>';
        });
        html += '<button class="btn-hint" onclick="afficherIndice(' + i + ')">💡 Indice</button>';
        html += '<p class="hint" id="hint' + i + '">' + q.indice + '</p></div>';
    });

    html += '<div class="fin"><button class="btn" onclick="terminerQuiz()">Fin</button></div>';
    html += '<div id="resultat"></div>';

    zone.innerHTML = html;
    zone.scrollIntoView({ behavior: 'smooth' });
}

// 2. Affiche l'indice d'une question
function afficherIndice(i) {
    document.getElementById('hint' + i).style.display = 'block';
}

// 3. Calcule et affiche le résultat
function terminerQuiz() {
    let score = 0;
    const blocs = document.querySelectorAll('.question');

    questionsActuelles.forEach((q, i) => {
        const labels = blocs[i].querySelectorAll('label');
        const choisi = document.querySelector('input[name="q' + i + '"]:checked');

        labels[q.correcte].classList.add('correct');

        if (choisi && Number(choisi.value) === q.correcte) {
            score++;
        } else if (choisi) {
            choisi.parentElement.classList.add('wrong');
        }
        labels.forEach(l => l.querySelector('input').disabled = true);
    });

    const total = questionsActuelles.length;
    let message = '📚 Relisez le cours et réessayez.';
    if (score === total) message = '🎉 Parfait, bravo !';
    else if (score >= total / 2) message = '👍 Bien joué, continuez !';

    const resultat = document.getElementById('resultat');
    resultat.style.display = 'block';
    resultat.innerHTML =
        '<div class="score">' + score + '<small> / ' + total + '</small></div>' +
        '<p>' + message + '</p>' +
        '<button class="btn" onclick="location.reload()">Recommencer</button>';
    resultat.scrollIntoView({ behavior: 'smooth' });
}

// ----- OUTILS COMMUNS -----
const el = id => document.getElementById(id);

// Crée des boutons "chips" : le premier est activé au départ
function creerChips(id, liste, callback) {
    const zone = el(id);
    liste.forEach((valeur, i) => {
        const b = document.createElement('button');
        b.className = 'chip';
        b.textContent = valeur;
        b.onclick = () => {
            zone.querySelectorAll('.chip').forEach(c => c.classList.remove('on'));
            b.classList.add('on');
            callback(valeur);
        };
        zone.appendChild(b);
        if (i === 0) b.click();
    });
}

// Barre de progression de lecture
window.addEventListener('scroll', () => {
    const barre = el('progress');
    if (!barre) return;
    const hauteur = document.documentElement.scrollHeight - window.innerHeight;
    barre.style.width = (window.scrollY / hauteur * 100) + '%';
});
