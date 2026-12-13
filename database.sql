CREATE DATABASE IF NOT EXISTS datos_personales;
USE datos_personales;

CREATE TABLE IF NOT EXISTS personas (
  codigo INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  edad INT,
  ciudad VARCHAR(50),
  telefono VARCHAR(20),
  sexo VARCHAR(10),
  email VARCHAR(100),
  fechanac DATE,
  salario DECIMAL(10,2),
  profesion VARCHAR(50)
);
