
package com.logging.userservice;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;

@SpringBootApplication
@RestController
public class UserServiceApplication {

    private static final Logger logger =
            LoggerFactory.getLogger(UserServiceApplication.class);

    public static void main(String[] args) {
        SpringApplication.run(UserServiceApplication.class, args);
    }

    @GetMapping("/")
    public String home() {
        logger.info("User service home endpoint accessed");
        return "User Service Running - Java Spring Boot";
    }

    @GetMapping("/users")
    public String users() {
        logger.info("Fetching all users");
        return "Users retrieved successfully";
    }

    @GetMapping("/error")
    public String error() {
        logger.error("Sample user service error");
        return "Sample user service error";
    }
}

