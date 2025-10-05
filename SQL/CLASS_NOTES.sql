CREATE DATABASE IF NOT EXISTS instagram;

USE instagram;

-- CREATE TABLE
CREATE TABLE user(
	id INT,
    age INT,
    name VARCHAR(30) NOT NULL,
    email VARCHAR(50) UNIQUE,
    followers INT DEFAULT 0,
    following INT,
    CONSTRAINT CHECK (age >= 13),
    PRIMARY KEY (id)
);

-- INSERT INTO TABLE
INSERT INTO user
(id, age, name, email, followers, following)
VALUES
(1, 14, "adam", "adam@yahoo.in", 123, 145),
(2, 15, "bob", "bob123@gmail.com", 200, 200),
(3, 16, "caesy", "caesy@gmail.com", 300, 306),
(4, 17, "donald", "donald@gmail.com", 200, 105);

-- WHERE CLAUSE
SELECT name, followers
FROM user
WHERE followers >= 200;

-- AND OPERATOR 
SELECT name, age, followers
FROM user
WHERE age > 15 AND followers > 200;

-- BETWEEN 
SELECT name, age, followers
FROM user
WHERE age BETWEEN 15 AND 17;

-- LIMIT CLAUSE
SELECT name, age, email
FROM user
WHERE age > 14
LIMIT 2;

-- ORDER BY CLAUSE 
SELECT name, age, followers
FROM user
ORDER BY followers ASC;

-- ADD EXTRA ROWS INTO USERS 
INSERT INTO user
(id, age, name, email, followers, following)
VALUES 
(5, 14, "eve", "eve@yahoo.in", 400, 145),
(6, 16, "farah", "farah@gmail.com", 10000, 1000);

-- AGGREGATE FUNCTION
SELECT count(age)
FROM user
WHERE age = 14;

-- GROUP BY CLAUSE 
SELECT age, max(followers)
FROM user
GROUP BY age;

-- HAVING CLAUSE 
SELECT age, max(followers)
FROM user
GROUP BY age
HAVING max(followers) > 200;

-- UPDATE EXISTING ROWS
UPDATE user
SET followers = 600
WHERE age = 16;
-- -- TURN OFF THE SAFE MODE
SET SQL_SAFE_UPDATES = 0;
-- -- Display table
SELECT * FROM user;

-- DELETE EXISTING ROWS
DELETE FROM user
WHERE age = 15;
-- SHOW THE TABLE 
SELECT * FROM user;

-- ALTER - ADD
ALTER TABLE user
ADD COLUMN city VARCHAR(25) DEFAULT "Delhi";
-- SHOW THE TABLE 
SELECT * FROM user;

-- ALTER - DROP
ALTER TABLE user
DROP COLUMN age;
-- show the table
SELECT * FROM user;

-- RENAME TABLE 
ALTER TABLE user
RENAME TO instaUser;
SELECT * FROM instaUSer;

-- RENAME IT TO USER 
ALTER TABLE instaUser 
RENAME TO user;

--  CHANGE THE COLUMN
ALTER TABLE USER
CHANGE COLUMN followers subs INT DEFAULT 0;
SELECT * FROM user;

-- MODIFY COLUMN
ALTER TABLE user
MODIFY subs INT DEFAULT 5;

INSERT INTO user
(id, name, email, following)
VALUES 
(7, "GEMINI", "gemi@yahoo.in", 145);
SELECT * FROM user;

-- TRUNCATE TABLE
TRUNCATE TABLE user;

-- CREATE TABLE post(
-- 	id INT PRIMARY KEY,
-- 	content VARCHAR(100),
-- 	user_id INT,
--  FOREIGN KEY (user_id) REFERENCES user(id)
-- );

-- INSERT INTO post
-- (id, content, user_id)
-- VALUES
-- (101, "Hello World", 3),
-- (102, "Bye Bye", 1);

-- SELECT id FROM post;




