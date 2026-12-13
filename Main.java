import java.util.ArrayList;
import java.util.HashMap;
import java.util.Scanner;

// Food Item Class
class FoodItem {
    int id;
    String name;
    double price;

    FoodItem(int id, String name, double price) {
        this.id = id;
        this.name = name;
        this.price = price;
    }
}

// Main Application
public class Main {

    static Scanner sc = new Scanner(System.in);
    static ArrayList<FoodItem> menu = new ArrayList<>();
    static HashMap<Integer, Integer> cart = new HashMap<>();

    // Add Food Items
    static void initializeMenu() {
        menu.add(new FoodItem(1, "Pizza", 250));
        menu.add(new FoodItem(2, "Burger", 120));
        menu.add(new FoodItem(3, "Sandwich", 100));
        menu.add(new FoodItem(4, "Fried Rice", 180));
        menu.add(new FoodItem(5, "Juice", 60));
        menu.add(new FoodItem(6, "Pasta", 200));
    }

    // Display Food Menu
    static void displayMenu() {
        System.out.println("\n========== FOOD MENU ==========");

        for (FoodItem item : menu) {
            System.out.println(item.id + ". " + item.name
                    + " - Rs." + item.price);
        }
    }

    // Add Item to Cart
    static void addToCart() {
        displayMenu();

        System.out.print("\nEnter Food ID: ");
        int id = sc.nextInt();

        FoodItem selectedItem = null;

        for (FoodItem item : menu) {
            if (item.id == id) {
                selectedItem = item;
                break;
            }
        }

        if (selectedItem == null) {
            System.out.println("Invalid Food ID!");
            return;
        }

        System.out.print("Enter Quantity: ");
        int quantity = sc.nextInt();

        if (quantity <= 0) {
            System.out.println("Quantity must be greater than zero!");
            return;
        }

        cart.put(id, cart.getOrDefault(id, 0) + quantity);

        System.out.println("Item added to cart successfully!");
    }

    // View Cart
    static void viewCart() {
        if (cart.isEmpty()) {
            System.out.println("\nYour cart is empty!");
            return;
        }

        double total = 0;

        System.out.println("\n========== YOUR CART ==========");

        for (FoodItem item : menu) {
            if (cart.containsKey(item.id)) {
                int quantity = cart.get(item.id);
                double amount = item.price * quantity;

                System.out.println(item.name + " x "
                        + quantity + " = Rs." + amount);

                total += amount;
            }
        }

        System.out.println("--------------------------------");
        System.out.println("Total Amount: Rs." + total);
    }

    // Remove Item from Cart
    static void removeItem() {
        System.out.print("\nEnter Food ID to Remove: ");
        int id = sc.nextInt();

        if (cart.containsKey(id)) {
            cart.remove(id);
            System.out.println("Item removed successfully!");
        } else {
            System.out.println("Item not found in cart!");
        }
    }

    // Place Order and Generate Bill
    static void placeOrder() {
        if (cart.isEmpty()) {
            System.out.println("\nYour cart is empty!");
            return;
        }

        double total = 0;

        System.out.println("\n========== FINAL BILL ==========");

        for (FoodItem item : menu) {
            if (cart.containsKey(item.id)) {
                int quantity = cart.get(item.id);
                double amount = item.price * quantity;

                System.out.println(item.name + " x "
                        + quantity + " = Rs." + amount);

                total += amount;
            }
        }

        double discount = 0;

        if (total >= 500) {
            discount = total * 0.10;
        }

        double finalAmount = total - discount;

        System.out.println("--------------------------------");
        System.out.println("Total Amount : Rs." + total);
        System.out.println("Discount     : Rs." + discount);
        System.out.println("Final Amount : Rs." + finalAmount);
        System.out.println("--------------------------------");

        System.out.println("Order placed successfully!");
        System.out.println("Thank you for ordering!");

        cart.clear();
    }

    // Main Method
    public static void main(String[] args) {

        initializeMenu();

        int choice;

        System.out.println("WELCOME TO ONLINE FOOD ORDERING SYSTEM");

        do {
            System.out.println("\n========== MAIN MENU ==========");
            System.out.println("1. View Food Menu");
            System.out.println("2. Add Item to Cart");
            System.out.println("3. View Cart");
            System.out.println("4. Remove Item from Cart");
            System.out.println("5. Place Order");
            System.out.println("6. Exit");

            System.out.print("\nEnter Your Choice: ");

            if (!sc.hasNextInt()) {
                System.out.println("Please enter a valid number!");
                sc.next();
                continue;
            }

            choice = sc.nextInt();

            switch (choice) {

                case 1:
                    displayMenu();
                    break;

                case 2:
                    addToCart();
                    break;

                case 3:
                    viewCart();
                    break;

                case 4:
                    removeItem();
                    break;

                case 5:
                    placeOrder();
                    break;

                case 6:
                    System.out.println("Thank you! Visit Again.");
                    break;

                default:
                    System.out.println("Invalid choice! Try again.");
            }

        } while (choice != 6);

        sc.close();
    }
}
