const express = require('express');
const compression = require('compression')
const app = express();

// configuración de applicacion
app.set('port', process.env.PORT || 6060);
app.set('views', './views');
app.set('view engine', 'pug');

// middlewares
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(compression());

// public
app.use(express.static('./public'));

// rutas de aplicacion
app.use(require('./routes'));

// servicio 
app.listen(app.get('port'), () => { 
    //console.log(`Servidor Web Escuchando en Puerto ${process.env.PORT || 8080} | Servicio Api: ${process.env.API}`);
    console.log(`Servidor Web Escuchando en Puerto ${app.get('port')} | Servicio Api: NO CONFIGURADA`);

});