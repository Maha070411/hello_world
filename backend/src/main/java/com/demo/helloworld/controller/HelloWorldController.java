package com.demo.helloworld.controller;


import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:3000")  
@RestController
@RequestMapping("/api")
public class HelloWorldController {

    @GetMapping("/hello")
    public String sayHello() {
        return "Hello World from Backend 🚀";
    }
}

