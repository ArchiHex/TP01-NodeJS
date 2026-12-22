
const http = require('http');

// Liste des etudiants
const students = [
    { id: 1, nom: 'sdaa', prenom: 'Sara', filiere: 'DEV' },
    { id: 2, nom: 'Saad', prenom: 'Youssef', filiere: 'DEV' },
    { id: 3, nom: 'said', prenom: 'Amine', filiere: 'ID' },
    { id: 4, nom: 'souad', prenom: 'Salma', filiere: 'DEV' },
    { id: 5, nom: 'sadam', prenom: 'Omar', filiere: 'ID' }
];

// Creation du serveur
const server = http.createServer((req, res) => {

    console.log(req.method, req.url);

    // Route accueil
    if (req.method === 'GET' && req.url === '/') {
        res.statusCode = 200;
        res.end('Bienvenue dans Student API');

    }

    // Route liste des etudiants
    else if (req.method === 'GET' && req.url === '/students') {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(students));

    }

    // Route about
    else if (req.method === 'GET' && req.url === '/about') {
        res.statusCode = 200;
        res.end('Student API - Application de gestion des etudiants');

    }

    // Route health
    else if (req.method === 'GET' && req.url === '/health') {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');

        res.end(JSON.stringify({
            status: 'OK',
            message: 'Server is running'
        }));

    }

    // Route introuvable
    else {
        res.statusCode = 404;
        res.end('Page introuvable');
    }

});

// Demarrage du serveur
const PORT = Number(process.env.PORT || 3000);

server.listen(PORT, () => {
    console.log(`Student API running on port ${PORT}`);
});
