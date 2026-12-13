const db = require('../db');

exports.todas = async () => {
  const [rows] = await db.query('SELECT * FROM personas ORDER BY codigo');
  return rows;
};

exports.buscar = async (id) => {
  const [rows] = await db.query('SELECT * FROM personas WHERE codigo = ?', [id]);
  return rows[0];
};

exports.crear = (p) =>
  db.query(
    `INSERT INTO personas (nombre, edad, ciudad, telefono, sexo, email, fechanac, salario, profesion)
     VALUES (?,?,?,?,?,?,?,?,?)`,
    [p.nombre, p.edad || null, p.ciudad, p.telefono, p.sexo, p.email,
     p.fechanac || null, p.salario || null, p.profesion]
  );

exports.actualizar = (id, p) =>
  db.query(
    `UPDATE personas SET nombre=?, edad=?, ciudad=?, telefono=?, sexo=?, email=?,
     fechanac=?, salario=?, profesion=? WHERE codigo=?`,
    [p.nombre, p.edad || null, p.ciudad, p.telefono, p.sexo, p.email,
     p.fechanac || null, p.salario || null, p.profesion, id]
  );

exports.eliminar = (id) => db.query('DELETE FROM personas WHERE codigo = ?', [id]);