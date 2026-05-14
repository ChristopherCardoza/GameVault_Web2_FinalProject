DROP DATABASE IF EXISTS "GameVault";
CREATE DATABASE "GameVault";

\c GameVault;

DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS games;
DROP TABLE IF EXISTS cart_items;
DROP TABLE IF EXISTS purchased_games;
DROP TABLE IF EXISTS reviews;

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'user',
);

CREATE TABLE games (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    release_date DATE,
    genre VARCHAR(100),
    publisher VARCHAR(100),
    image_url VARCHAR(255)
);