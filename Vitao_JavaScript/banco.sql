
/*
CREATE DATABASE ESCOLA;
USE ESCOLA;
*/
/*   */

/* 
CREATE TABLE ALUNOS (
    ID INT AUTO_INCREMENT PRIMARY KEY,
    NOME VARCHAR(120) NOT NULL
);
*/

/* 
CREATE TABLE CURSOS (
    ID INT AUTO_INCREMENT PRIMARY KEY,
    NOME_CURSO VARCHAR(120) NOT NULL
);
*/
/*
CREATE TABLE MATRICULAS (
    ID INT AUTO_INCREMENT PRIMARY KEY,
    ALUNO_ID INT NOT NULL,
    CURSO_ID INT NOT NULL,
    FOREIGN KEY (ALUNO_ID) REFERENCES ALUNOS(ID),
    FOREIGN KEY (CURSO_ID) REFERENCES CURSOS(ID)
);
*/

/*
INSERT INTO ALUNOS (NOME) VALUES
('Gabriel'),('Marina'),('Sofia'),('Tito');
*/

/*
INSERT INTO CURSOS (NOME_CURSO) VALUES
('Informática'),('Administração'),('Mecânica'),('Eletrotécnica');
*/
/*
INSERT INTO MATRICULAS (ALUNO_ID, CURSO_ID) VALUES
(1, 1), -- Gabriel -> Informática
(2, 2), -- Marina -> Administração
(3, 3), -- Mariah -> Mecânica
(4, 1); -- Tito -> Informática
*/

SELECT * FROM alunos
SELECT * FROM cursos
SELECT * FROM matriculas


