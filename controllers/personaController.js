const Persona = require('../models/persona');

exports.listar = async (req, res) => {
  const personas = await Persona.todas();
  res.render('index', { personas });
};

exports.nuevo = (req, res) => {
  res.render('form', { persona: {}, accion: '/personas' });
};

exports.crear = async (req, res) => {
  await Persona.crear(req.body);
  res.redirect('/');
};

exports.editar = async (req, res) => {
  const persona = await Persona.buscar(req.params.id);
  res.render('form', { persona, accion: `/personas/${req.params.id}` });
};

exports.actualizar = async (req, res) => {
  await Persona.actualizar(req.params.id, req.body);
  res.redirect('/');
};

exports.eliminar = async (req, res) => {
  await Persona.eliminar(req.params.id);
  res.redirect('/');
};
