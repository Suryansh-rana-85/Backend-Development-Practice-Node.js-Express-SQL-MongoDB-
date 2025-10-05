-- Q1
CREATE DATABASE IF NOT EXISTS college;

USE college;

CREATE TABLE teacher (
	id INT,
    name VARCHAR(30),
    subject VARCHAR(25),
    salary INT
);

INSERT INTO teacher
(id, name, subject, salary)
VALUES
(23, "ajay", "math", 50000),
(47, "bharat", "english", 60000),
(18, "chetan", "chemistry", 45000),
(9, "divya", "physics", 75000);

SELECT * FROM teacher;

SELECT * FROM teacher
WHERE salary > 55000;

ALTER TABLE teacher
CHANGE COLUMN salary ctc INT;
SELECT * FROM teacher;

UPDATE teacher
SET ctc = ctc + ctc * 0.25;
SELECT * FROM teacher;

ALTER TABLE teacher
ADD COLUMN city VARCHAR(25) DEFAULT "Gurgaon";
SELECT * FROM teacher;

ALTER TABLE teacher
DROP COLUMN ctc;
SELECT * FROM teacher;

CREATE TABLE student(
rollno INT,
name VARCHAR(25),
city VARCHAR(30),
marks INT
);

INSERT INTO student
(rollno, name, city, marks)
VALUES
(110, "adam", "Delhi", 76),
(108, "bob", "Mumbai", 65),
(124, "caesy", "Pune", 94),
(112, "duke", "Pune", 80);

SELECT * FROM student;

SELECT * FROM student
WHERE marks > 75;

SELECT DISTINCT city
FROM student;

SELECT city, max(marks)
FROM student
GROUP BY city;

SELECT AVG(marks)
FROM student;

ALTER TABLE student
ADD COLUMN grade VARCHAR(2);

UPDATE studentclea
SET grade = "O"
WHERE marks >= 80;

UPDATE student
SET grade = "A"
WHERE marks >= 70 AND marks =< 80;

UPDATE student 
SET grade = "B"
WHERE marks >= 60 AND marks =< 70;

SELECT * FROM student
ORDER BY rollno ASC;

