## API Endpoints

### Users
POST /users  
GET /users  
GET /users/:id  
POST /users/authenticate  

### Products
GET /products  
GET /products/:id  
POST /products  

### Orders
POST /orders  
GET /orders  
GET /orders/:id  
POST /orders/:id/products  
GET /users/:user_id/orders  

## Database Schema

### users
id SERIAL PK  
first_name VARCHAR  
last_name VARCHAR  
password_digest VARCHAR  

### products
id SERIAL PK  
name VARCHAR  
price NUMERIC  
category VARCHAR  

### orders
id SERIAL PK  
user_id INTEGER FK  
status VARCHAR  

### order_products
id SERIAL PK  
order_id INTEGER FK  
product_id INTEGER FK  
quantity INTEGER  
