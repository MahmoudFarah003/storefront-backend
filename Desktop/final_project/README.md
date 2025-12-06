# Storefront Backend API
## Setup Instructions
### Install Dependencies
```bash
yarn install
Run Server:
yarn watch
Server runs on:
http://localhost:3000

Database Setup:
PostgreSQL
Port: 5432
Environment Variables:
Create .env file:
POSTGRES_HOST=127.0.0.1
POSTGRES_DB=storefront
POSTGRES_TEST_DB=storefront_test
POSTGRES_USER=storefront_user
POSTGRES_PASSWORD=store123
ENV=dev
BCRYPT_PASSWORD=pepper
SALT_ROUNDS=10
TOKEN_SECRET=secret123
Run Migrations:
npx db-migrate up
Run Tests:
yarn test

