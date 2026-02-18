package com.bakery.backend.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SwaggerConfig {

    @Bean
    public OpenAPI bakeryOpenAPI() {
        return new OpenAPI()
                .info(new Info().title("Bakery Management API")
                        .description("API for Bakery Management System")
                        .version("1.0"));
    }
}
