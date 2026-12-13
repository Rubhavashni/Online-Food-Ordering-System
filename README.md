# Online Food Ordering System

## 1. Project Overview

The Online Food Ordering System is a web-based application designed to simplify the process of ordering food online.

The application allows customers to explore available food items, view prices, select quantities, add products to a shopping cart, calculate bills and submit their order details.

The system uses HTML, CSS and JavaScript for the frontend, Java for application logic and MySQL for database management.

## 2. Project Objectives

- Develop a user-friendly online food ordering platform.
- Display food items with their prices and descriptions.
- Allow customers to select food items and quantities.
- Provide shopping cart management.
- Calculate subtotal, discount and final bill automatically.
- Collect customer and delivery information.
- Store food and order information in a relational database.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| Java | Application logic |
| HTML5 | Webpage structure |
| CSS3 | Website styling |
| JavaScript | Client-side functionality |
| MySQL | Database management |
| GitHub | Source code management |

## 4. Main Features

### Food Menu
- Displays different food items.
- Shows food descriptions and prices.
- Provides quantity selection.

### Shopping Cart
- Add food items to the cart.
- Update item quantities through additional selections.
- Remove food items.
- Display cart details dynamically.

### Bill Calculation
- Calculate individual item amounts.
- Calculate subtotal.
- Apply a 10% discount for orders of Rs.500 or above.
- Calculate the final payable amount.

### Customer Information
- Collect customer name.
- Collect email address.
- Collect mobile number.
- Collect delivery address.
- Provide payment method selection.

### Order Confirmation
- Validate customer information.
- Display order summary.
- Show order confirmation.

## 5. Project Folder Structure

Online-Food-Ordering-System/

    Main.java
    index.html
    style.css
    script.js
    database.sql
    README.md

## 6. Software Requirements

- Java Development Kit (JDK)
- MySQL Server
- MySQL Workbench
- Web Browser (Google Chrome or Microsoft Edge)
- Visual Studio Code or any code editor
- GitHub Account

## 7. Installation and Execution

### Step 1: Clone the Repository

Open the terminal and execute:

    git clone YOUR_GITHUB_REPOSITORY_URL

### Step 2: Open the Project

Open the downloaded project folder using Visual Studio Code.

### Step 3: Run the Frontend

Open the index.html file in a web browser.

Alternatively, use the Live Server extension in Visual Studio Code.

### Step 4: Execute the SQL File

1. Open MySQL Workbench.
2. Connect to your MySQL server.
3. Open database.sql.
4. Execute the SQL statements.
5. Refresh the database schemas.

### Step 5: Compile and Run Java

If Main.java is a standalone Java program:

    javac Main.java

    java Main

Note: Java and the HTML frontend are currently separate unless application integration is implemented.

## 8. Database Design

The MySQL database is named FoodOrderingDB.

It contains five main tables:

1. Customers – Stores customer information.
2. FoodItems – Stores food item details and prices.
3. Orders – Stores customer order information.
4. OrderDetails – Stores individual items belonging to an order.
5. Payments – Stores payment method and payment status information.

Primary keys and foreign keys are used to establish relationships between tables.

## 9. Discount Calculation

The system applies a 10% discount when the subtotal is Rs.500 or above.

Example:

Subtotal: Rs.600

Discount: Rs.60

Final Amount: Rs.540

## 10. Future Enhancements

- Integrate Java with MySQL using JDBC.
- Connect the frontend with Java backend services.
- Implement customer registration and login.
- Add real payment gateway integration.
- Implement order tracking.
- Add administrator functionality for managing food items.
- Store and retrieve customer orders from the database.

## 11. Developer Information

**Developed by:** Rubhavashni L R

**Course:** Computer Science and Business Systems

**College:** K. Ramakrishnan College of Engineering

**GitHub:** https://github.com/Rubhavashni

## 12. Conclusion

The Online Food Ordering System demonstrates the use of frontend web technologies, Java programming and relational database concepts to develop a food ordering application.

The project provides a foundation for developing a more complete online food ordering platform with backend integration and database connectivity.
