
CREATE DATABASE FoodOrderingDB;

USE FoodOrderingDB;


CREATE TABLE Customers (
    customer_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(15) NOT NULL,
    delivery_address VARCHAR(255) NOT NULL
);


CREATE TABLE FoodItems (
    food_id INT PRIMARY KEY AUTO_INCREMENT,
    food_name VARCHAR(100) NOT NULL,
    category VARCHAR(50),
    description VARCHAR(255),
    price DECIMAL(10,2) NOT NULL,
    availability BOOLEAN DEFAULT TRUE
);


CREATE TABLE Orders (
    order_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT NOT NULL,
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    total_amount DECIMAL(10,2) NOT NULL,
    discount DECIMAL(10,2) DEFAULT 0,
    final_amount DECIMAL(10,2) NOT NULL,
    order_status VARCHAR(30) DEFAULT 'Pending',

    FOREIGN KEY (customer_id)
    REFERENCES Customers(customer_id)
);


CREATE TABLE OrderDetails (
    order_detail_id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT NOT NULL,
    food_id INT NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(10,2) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,

    FOREIGN KEY (order_id)
    REFERENCES Orders(order_id),

    FOREIGN KEY (food_id)
    REFERENCES FoodItems(food_id)
);


CREATE TABLE Payments (
    payment_id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT NOT NULL,
    payment_method VARCHAR(30) NOT NULL,
    payment_amount DECIMAL(10,2) NOT NULL,
    payment_status VARCHAR(30) DEFAULT 'Pending',
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (order_id)
    REFERENCES Orders(order_id)
);


INSERT INTO FoodItems
(food_name, category, description, price)
VALUES
('Cheese Pizza', 'Fast Food', 'Cheese and vegetable pizza', 250.00),
('Veg Burger', 'Fast Food', 'Fresh vegetable burger', 120.00),
('Veg Sandwich', 'Fast Food', 'Vegetable and cheese sandwich', 100.00),
('Veg Fried Rice', 'Main Course', 'Vegetable fried rice', 180.00),
('Italian Pasta', 'Main Course', 'Creamy Italian pasta', 200.00),
('Fresh Juice', 'Beverages', 'Fresh fruit juice', 60.00);


INSERT INTO Customers
(customer_name, email, phone, delivery_address)
VALUES
('Arun Kumar', 'arun@gmail.com', '9876543210', 'Trichy, Tamil Nadu'),
('Priya', 'priya@gmail.com', '9876543211', 'Chennai, Tamil Nadu');


INSERT INTO Orders
(customer_id, total_amount, discount, final_amount, order_status)
VALUES
(1, 500.00, 50.00, 450.00, 'Confirmed');


INSERT INTO OrderDetails
(order_id, food_id, quantity, unit_price, subtotal)
VALUES
(1, 1, 2, 250.00, 500.00);


INSERT INTO Payments
(order_id, payment_method, payment_amount, payment_status)
VALUES
(1, 'UPI', 450.00, 'Completed');


SELECT * FROM Customers;

SELECT * FROM FoodItems;

SELECT * FROM Orders;

SELECT * FROM OrderDetails;

SELECT * FROM Payments;


SELECT
    food_name,
    category,
    price
FROM FoodItems
WHERE availability = TRUE
ORDER BY price ASC;


SELECT
    customer_name,
    email,
    phone
FROM Customers;


SELECT
    Orders.order_id,
    Customers.customer_name,
    Orders.order_date,
    Orders.total_amount,
    Orders.discount,
    Orders.final_amount,
    Orders.order_status
FROM Orders
INNER JOIN Customers
ON Orders.customer_id = Customers.customer_id;


SELECT
    Orders.order_id,
    FoodItems.food_name,
    OrderDetails.quantity,
    OrderDetails.unit_price,
    OrderDetails.subtotal
FROM OrderDetails
INNER JOIN Orders
ON OrderDetails.order_id = Orders.order_id
INNER JOIN FoodItems
ON OrderDetails.food_id = FoodItems.food_id;


SELECT
    Customers.customer_name,
    COUNT(Orders.order_id) AS total_orders
FROM Customers
LEFT JOIN Orders
ON Customers.customer_id = Orders.customer_id
GROUP BY Customers.customer_id, Customers.customer_name;


SELECT
    SUM(final_amount) AS total_revenue
FROM Orders;


SELECT
    category,
    COUNT(*) AS total_items
FROM FoodItems
GROUP BY category;


UPDATE FoodItems
SET price = 270.00
WHERE food_id = 1;


UPDATE Orders
SET order_status = 'Delivered'
WHERE order_id = 1;


DELETE FROM OrderDetails
WHERE order_detail_id = 1;


SELECT
    customer_name,
    email
FROM Customers
WHERE customer_id = 1;
