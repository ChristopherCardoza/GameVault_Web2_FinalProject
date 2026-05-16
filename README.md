---
title: "Project Proposal – GameVault"
authors: ["Jaden Mayoff", "Christopher Cardoza"]
---

# Project Proposal

## Table of Contents

- [Description](#description)
- [Features](#features)
- [Stories / Requirements](#stories--requirements)
- [Expected API Routes](#expected-api-routes)

## Description

Introducing **GameVault**, an online video game store where users can browse games, manage their shopping cart, and admins can add, remove, and update the catalog. This app is for:

- Gamers looking for a simple and organized way to browse and buy games.
- Store managers who need the ability to update game details and manage the available titles.
- Users who want an easy account system to securely log in, shop, and manage their library.

Many online stores can feel overwhelming with unnecessary complexity or lack the administrative controls needed to manage video game inventories. This app aims to provide a great shopping experience for users while giving managers the system they need to maintain their game catalog.

## Features

The features include a login system for users where they create an account and are able to log in and out. Users can browse many different video games and, when logged in, can also add games to their cart and “purchase” them.

## Stories / Requirements

### User Manager Stories

- As a user I want to be able to have a manager account to have more control.
- As a user I want to be able to edit games information to control the details.
- As a user I want to be able to remove games to better control the selection.

### Task Stories

- As a user I want to browse the video games to look for any I like.
- As a user I want to be able to view the further details of a game.
- As a user I want to be able to select a game and add it to my cart to buy what I want.
- As a user I want to be able to remove a game from my cart to only buy what I want.
- As a user I want to be able to “buy/purchase” the items in my cart to enjoy my selections.
- As a user I want to be able to make a review on a game I purchased.
- As a user I want to be able to remove a review I made on a game.

### General Site Stories

- As a user I want to be able to create an account to then login.
- As a user I want to be able to login to my account to buy some games.
- As a user I want to be able to log out of my account to securely end my session.

## Expected API Routes

| Route                            | Controller                     | Response           | Description                                             |
| -------------------------------- | ------------------------------ | ------------------ | ------------------------------------------------------- |
| **GET /**                        | `HomeController::index`        | 200 HomeView       | The homepage                                            |
| **GET /login**                   | `AuthController::showLogin`    | 200 LoginView      | Display login page                                      |
| **POST /login**                  | `AuthController::login`        | 302 /              | Authenticate user login, start session, redirect to `/` |
| **GET /games**                   | `GameController::index`        | 200 GamesListView  | Browsing page for available video games                 |
| **GET /games/:id**               | `GameController::getGame`      | 200 GameDetailView | Get details for a chosen game                           |
| **POST /cart/:id**               | `CartController::addToCart`    | 201 /cart          | Adds a game to the user's cart and redirects to cart    |
| **DELETE /cart/:id**             | `CartController::removeItem`   | 200 /cart          | Removes a game from the cart, redirects to cart         |
| **PUT /games/:id**               | `GameController::updateGame`   | 200 GameDetailView | Updates game info                                       |
| **DELETE /games/:id**            | `GameController::deleteGame`   | 200 /games         | Removes game and redirects to games                     |
| **POST /games/:id**              | `GameController::addGame`      | 201 /games         | Adds game and redirects to games                        |
| **DELETE /games/:id/review/:id** | `GameController::deleteReview` | 201                | Deletes a review                                        |
| **POST /games/:id/review/:id**   | `ReviewController::addReview`  | 201                | Adds a review of a game and redirects to the review     |

![Database image](./Proposal_Images/DatabaseDesign.png)
![Wireframe image](./Proposal_Images/WireFrame.png)

## Test cases

- When creating an account, ensure the user/email is unique.
- When creating an account, ensure the password fits a crteria.
- When logging in, ensure the user exists.
- When logging in, ensure the username and password combo are valid.
- Ensure only an admin can add, edit, or remove a game.
- When adding a game, ensure all fields are filled out and valid.
- When buying a game, ensure the user is logged in.
- When buying a game, ensure it goes to the user's cart.
- When a user goes to their cart, ensure they are logged in.
- When making a review, the user must have the game the review is for in the purchased games.

## Files and Folder Template

### Client

- HomePage/GamePage
- Login
- Create Account
- Account Info
- Cart
- Game Details
- Game Review

### Server

- HomeController
- AuthenticationController
- GameController
- CartController
- ReviewController

### Model

- Users.ts
- Games.ts
- GameReview.ts
- PurchasedGame.ts
