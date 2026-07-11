const express = require('express');
const router = express.Router();
const axios = require('axios');

router.get('/', (req, res) => {
  res.render('./home/');
});

router.get('/nosotros', (req, res) => {
  res.render('./nosotros/');
});

router.get('/contacto', (req, res) => {
  res.render('./contacto/');
});

router.get('/tienda', (req, res) => {

  var categoria = (req.query.categoria != undefined) ? req.query.categoria : '';
  var departamento = (req.query.departamento != undefined) ? req.query.departamento : '';

  res.render('./tienda/', { categoria: categoria, departamento: departamento, query: req.query.query });

});

router.get('/producto/:producto_id', async (req, res) => {
  res.render('./producto', { producto_id: req.params.producto_id });
});

router.get('/pago', (req, res) => {
  res.render('./pago/');
});
router.get('/pago/completo', (req, res) => {
  res.render('./pago/completo');
});

module.exports = router;
