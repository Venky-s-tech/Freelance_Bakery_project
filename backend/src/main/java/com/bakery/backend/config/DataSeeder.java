package com.bakery.backend.config;

import com.bakery.backend.model.Category;
import com.bakery.backend.model.Product;
import com.bakery.backend.repository.CategoryRepository;
import com.bakery.backend.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.Arrays;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        if (categoryRepository.count() == 0) {
            seedData();
        }
    }

    private void seedData() {
        // Categories
        Category sweets = new Category();
        sweets.setName("Sweets");

        Category cakes = new Category();
        cakes.setName("Cakes");

        Category snacks = new Category();
        snacks.setName("Snacks");

        categoryRepository.saveAll(Arrays.asList(sweets, cakes, snacks));

        // Products - Sweets
        Product laddu = new Product();
        laddu.setName("Motichoor Laddu");
        laddu.setDescription("Delicious traditional Indian sweet made from gram flour.");
        laddu.setPrice(new BigDecimal("15.00"));
        laddu.setStock(100);
        laddu.setCategory(sweets);
        laddu.setImageUrl("/images/products/motichoor-laddu.jpg");

        Product kajuKatli = new Product();
        kajuKatli.setName("Kaju Katli");
        kajuKatli.setDescription("Premium cashew fudge, a festive favorite.");
        kajuKatli.setPrice(new BigDecimal("25.00"));
        kajuKatli.setStock(50);
        kajuKatli.setCategory(sweets);
        kajuKatli.setImageUrl("/images/products/kaju-katli.jpg");

        Product mysorePak = new Product();
        mysorePak.setName("Mysore Pak");
        mysorePak.setDescription("Rich and melt-in-the-mouth sweet made of ghee.");
        mysorePak.setPrice(new BigDecimal("20.00"));
        mysorePak.setStock(60);
        mysorePak.setCategory(sweets);
        mysorePak.setImageUrl("/images/products/mysore-pak.jpg");

        // Products - Cakes
        Product blackForest = new Product();
        blackForest.setName("Black Forest Cake");
        blackForest.setDescription("Chocolate sponge cake with cherries and whipped cream.");
        blackForest.setPrice(new BigDecimal("500.00"));
        blackForest.setStock(10);
        blackForest.setCategory(cakes);
        blackForest.setImageUrl("/images/products/black-forest.jpg");

        Product redVelvet = new Product();
        redVelvet.setName("Red Velvet Cake");
        redVelvet.setDescription("Classic red velvet cake with cream cheese frosting.");
        redVelvet.setPrice(new BigDecimal("600.00"));
        redVelvet.setStock(8);
        redVelvet.setCategory(cakes);
        redVelvet.setImageUrl("/images/products/red-velvet.jpg");

        Product pineappleCake = new Product();
        pineappleCake.setName("Pineapple Cake");
        pineappleCake.setDescription("Fresh cream cake with pineapple chunks.");
        pineappleCake.setPrice(new BigDecimal("450.00"));
        pineappleCake.setStock(12);
        pineappleCake.setCategory(cakes);
        pineappleCake.setImageUrl("/images/products/pineapple-cake.jpg");

        // Products - Snacks
        Product samosa = new Product();
        samosa.setName("Samosa");
        samosa.setDescription("Crispy pastry filled with spiced potatoes and peas.");
        samosa.setPrice(new BigDecimal("20.00"));
        samosa.setStock(200);
        samosa.setCategory(snacks);
        samosa.setImageUrl("/images/products/samosa.jpg");

        Product vegPuff = new Product();
        vegPuff.setName("Veg Puff");
        vegPuff.setDescription("Flaky pastry filled with mixed vegetable curry.");
        vegPuff.setPrice(new BigDecimal("25.00"));
        vegPuff.setStock(100);
        vegPuff.setCategory(snacks);
        vegPuff.setImageUrl("/images/products/veg-puff.jpg");

        Product paneerRoll = new Product();
        paneerRoll.setName("Paneer Roll");
        paneerRoll.setDescription("Spiced paneer filling wrapped in a soft roll.");
        paneerRoll.setPrice(new BigDecimal("50.00"));
        paneerRoll.setStock(40);
        paneerRoll.setCategory(snacks);
        paneerRoll.setImageUrl("/images/products/paneer-roll.jpg");

        productRepository.saveAll(Arrays.asList(
                laddu, kajuKatli, mysorePak,
                blackForest, redVelvet, pineappleCake,
                samosa, vegPuff, paneerRoll));

        System.out.println("Data Seeding Completed: Categories and Products added.");
    }
}
