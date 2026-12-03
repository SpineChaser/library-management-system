# Library Management System



## 1. Project Overview



The Library Management System is a backend application designed to manage a library's book catalogue and related information.



The system uses NestJS, Prisma ORM and PostgreSQL. It provides a structured relational data layer for managing books, genres, users and prescribed school set books.



## 2. Technology Stack



- **Backend framework:** NestJS

- **Programming language:** TypeScript

- **ORM:** Prisma 7

- **Database:** PostgreSQL

- **Hosted database:** Supabase PostgreSQL

- **Database driver:** PostgreSQL with Prisma driver adapter



## 3. Project Structure

The project is organized into a NestJS backend API and a React frontend.

```text
library-management-system/
|
+-- api/
|   +-- prisma/
|   |   +-- migrations/
|   |   +-- schema.prisma
|   |   +-- seed.ts
|   |
|   +-- src/
|   |   +-- auth/
|   |   |   +-- dto/
|   |   |   +-- auth.controller.ts
|   |   |   +-- auth.module.ts
|   |   |   +-- auth.service.ts
|   |   |   +-- jwt-auth.guard.ts
|   |   |   +-- jwt.strategy.ts
|   |   |   +-- roles.decorator.ts
|   |   |   +-- roles.guard.ts
|   |   |
|   |   +-- books/
|   |   |   +-- dto/
|   |   |   +-- books.controller.ts
|   |   |   +-- books.module.ts
|   |   |   +-- books.service.ts
|   |   |
|   |   +-- genres/
|   |   |   +-- dto/
|   |   |   +-- genres.controller.ts
|   |   |   +-- genres.module.ts
|   |   |   +-- genres.service.ts
|   |   |
|   |   +-- prisma/
|   |   |   +-- prisma.module.ts
|   |   |   +-- prisma.service.ts
|   |   |
|   |   +-- generated/
|   |   +-- app.controller.ts
|   |   +-- app.controller.spec.ts
|   |   +-- app.module.ts
|   |   +-- app.service.ts
|   |   +-- main.ts
|   |
|   +-- docs/
|   |   +-- postman_collection.json
|   |
|   +-- .env.example
|   +-- package.json
|   +-- prisma.config.ts
|   +-- README.md
|   +-- AGENTS.md
|
+-- client/
|   +-- public/
|   |
|   +-- src/
|   |   +-- assets/
|   |   +-- components/
|   |   |   +-- BookCard.jsx
|   |   |   +-- BookGrid.jsx
|   |   |   +-- GenreFilter.jsx
|   |   |   +-- Navbar.jsx
|   |   |   +-- ProtectedRoute.jsx
|   |   |   +-- SearchBar.jsx
|   |   |
|   |   +-- context/
|   |   |   +-- ReadingListContext.jsx
|   |   |
|   |   +-- pages/
|   |   |   +-- BookDetail.jsx
|   |   |   +-- HomePage.jsx
|   |   |   +-- LoginPage.jsx
|   |   |   +-- ReadingListPage.jsx
|   |   |   +-- RegisterPage.jsx
|   |   |   +-- SpaceBookingPage.jsx
|   |   |
|   |   +-- App.jsx
|   |   +-- App.css
|   |   +-- index.css
|   |   +-- main.jsx
|   |
|   +-- package.json
|   +-- vite.config.js
|
+-- .gitignore
+-- README.md
+-- architecture.md

## 4. Database Models



### User



Stores registered system users.



Important fields:

- `id`

- `name`

- `email`

- `password`

- `role`

- `createdAt`

- `updatedAt`



The Role enum defines two user roles:



- `PATRON`

- `LIBRARIAN`



### Genre



Stores book categories.



Important fields:

- `id`

- `name`

- `description`

- `createdAt`

- `updatedAt`



A genre can be associated with multiple books.



### Book



Stores the library's book catalogue.



Important fields:

- `id`

- `title`

- `author`

- `isbn`

- `publicationYear`

- `totalCopies`

- `availableCopies`

- `genreId`

- `createdAt`

- `updatedAt`



Each book belongs to one genre.



### SetBook



Stores additional information about prescribed secondary-school literature.



It links to a Book and records:

- Subject

- Category

- Curriculum

- Class level

- Publisher

- Compulsory status, where known

- Prescription start and end years

- Notes



The system includes enums for set-book subjects, categories and curriculum types.



## 5. Schema Decisions



### Why Book references Genre



The Book model uses a `genreId` foreign key to reference the Genre model instead of storing the genre name directly inside each book.



This relational design provides several benefits:



1. **Reduces duplication:** Genre names and descriptions are stored once.

2\. **Maintains consistency:** A book can only reference an existing genre through its foreign key.

3\. **Simplifies updates:** Changing a genre description does not require updating every book.

4\. **Supports queries:** Prisma relations make it possible to retrieve books together with their associated genres.



This design follows relational database principles and makes the catalogue easier to maintain.



### Why SetBook is a separate model



Set-book information contains additional details that do not apply to every book, such as curriculum, class level and prescription period.



Keeping these details in a separate model avoids adding curriculum-specific fields to every ordinary book.



## 6. Database Setup



### Prerequisites



Install:



- Node.js

- npm

- PostgreSQL database or a hosted PostgreSQL service

- Git



### Install dependencies



Open a terminal in the `api` directory:



```bash

cd api

npm install

```



### Configure environment variables



Create a `.env` file using `.env.example` as a template.



Set `DATABASE_URL` to your PostgreSQL connection string.



Do not commit `.env` or expose database credentials.



### Generate Prisma Client



```bash

npx prisma generate

```



### Apply database migrations



For an already-created migration history:



```bash

npx prisma migrate deploy

```



### Seed the database



```bash

npx prisma db seed

```



The seed script creates or updates the sample genres, general books and set-book records.



## 7. Running the API



From the `api` directory:



```bash

npm run start:dev

```



The NestJS application runs in development mode.



## 8. Validation and Build



Validate the Prisma schema:



```bash

npx prisma validate

```



Check TypeScript files:



```bash

npx tsc --noEmit

```



Build the API:



```bash

npm run build

```



## 9. Database Migrations



Database schema changes are tracked in:



```text

api/prisma/migrations/

```



Each migration records a database structure change and allows the schema history to be reproduced in another environment.



## 10. Assignment Deliverables



The project combines the shared requirements of Assignment 1 and Assignment 2:



- Prisma models for Book, Genre and User.

- Role enum with PATRON and LIBRARIAN.

- Relational Book-to-Genre association.

- Hosted PostgreSQL database.

- Database migrations.

- Seed data containing at least 15 books across at least four genres.

- Prisma service integrated into NestJS.

- Documented database schema decisions.

- Additional SetBook model for curriculum-specific literature information.



## 11. Security Notes



- Database credentials are stored in environment variables.

- `.env` files are excluded from Git.

- Generated dependencies and build artefacts are excluded from Git.

- Passwords must be securely hashed before being stored in the database.

 
## Prisma vs Document Databases

One thing that felt different when using Prisma compared
with a document database was how relationships are
defined and managed.

With Prisma and PostgreSQL, relationships are explicitly
modelled using foreign keys. For example, each Book
references a Genre through genreId. This helps maintain
data consistency and avoids duplicating genre information
across multiple books.

In a document database, related information can instead
be embedded inside documents. This can make retrieving
related data convenient, but may lead to duplicated
information when the same data is used in multiple places.

Using Prisma helped me understand the importance of
relational modelling, foreign keys, migrations and
maintaining data integrity.

## 12. Completed API Implementation
### Authentication
Method	Endpoint	Description
POST	/auth/register	Register a new user
POST	/auth/login	Log in and receive a JWT

Passwords are hashed using bcrypt before storage. Newly registered users receive the PATRON role by default.
### Genre Endpoints
Method	Endpoint	Description
POST	/genres	Create a genre
GET	/genres	Retrieve all genres
GET	/genres/:id	Retrieve one genre
PATCH	/genres/:id	Update a genre
DELETE	/genres/:id	Delete a genre

### Book Endpoints
Method	Endpoint	Description
POST	/books	Create a book
GET	/books	Retrieve books
GET	/books/:id	Retrieve one book
PATCH	/books/:id	Update a book
DELETE	/books/:id	Delete a book

The book listing endpoint supports:
- genreId â€“ Filter books by genre.
- search â€“ Search book titles and authors.
- page â€“ Select the page number.
- limit â€“ Control the number of results per page.
Example:
GET /books?page=1&limit=10&search=river


### Authorization
Creating, updating and deleting books requires a valid JWT access token and the LIBRARIAN role.

Include the token in the request header:
Authorization: Bearer YOUR_ACCESS_TOKEN


PATRON users cannot perform protected book write operations.
### Validation and Security
The application uses a global NestJS ValidationPipe with:
- whitelist: true
- forbidNonWhitelisted: true
- transform: true
DTOs validate incoming book, genre and authentication data.

CORS is enabled in the NestJS application.
### Postman Testing
The Postman collection is available at:

api/docs/postman_collection.json

Import this file into Postman to test authentication, genre and book endpoints.

Set the baseUrl collection variable to http://localhost:3000.

Log in to obtain an access token. Use a LIBRARIAN account to test protected book operations.

## 13. Future Development
Potential next development stages include:
- Book borrowing and returns.
- Book reviews and ratings.
- User profile management.
- Library inventory management.
- Additional reporting features.
