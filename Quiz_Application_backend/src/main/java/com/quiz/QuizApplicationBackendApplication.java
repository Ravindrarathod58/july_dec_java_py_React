package com.quiz;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class QuizApplicationBackendApplication {

	public static void main(String[] args) {
		System.out.println("Application Started");
		SpringApplication.run(QuizApplicationBackendApplication.class, args);
	}

}
