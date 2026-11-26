const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// HOME PAGE
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// SERVICES PAGE
app.get('/our services.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'our services.html'));
});

// ABOUT PAGE
app.get('/about.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

// CONTACT PAGE
app.get('/contact.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

// CONTACT FORM
app.post('/contact.html', (req, res) => {
    const { name, email, subject, message } = req.body;

    console.log('New message received');
    console.log(name, email, subject, message);

     res.send(`
        <h1>Thank you, ${name}!</h1>
        <p>Your message has been received.</p>
        <a href="/">Return to homepage</a>
    `);

});

app.listen(PORT, () => {
    console.log(`DRIVEHUB running at http://localhost:${PORT}`);
});



app.post('/contact.html', (req, res) => {

    const { name, email, subject, message } = req.body;

    console.log('New Contact Message');
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Subject:', subject);
    console.log('Message:', message);

    res.send(`
        <h1>Thank you, ${name}!</h1>
        <p>Your message has been received.</p>
        <a href="/">Return to homepage</a>
    `);

});



app.listen(PORT, () => {
    console.log(`DRIVEHUB app running at port ${PORT}`);
});