const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use('/', require('./routes/personaRoutes'));

app.listen(3000, () => console.log('App en http://localhost:3000'));