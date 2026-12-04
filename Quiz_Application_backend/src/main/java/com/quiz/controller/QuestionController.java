package com.quiz.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.quiz.dto.QuestionRequest;
import com.quiz.service.QuestionService;

@RestController
@RequestMapping("/questions")
@CrossOrigin(origins = "*")
public class QuestionController {
	
	@Autowired
	private QuestionService questionService;
	
	@PostMapping("/add")
	public ResponseEntity add(@RequestBody QuestionRequest request) {
		return questionService.addQuestion(request);
		
	}
	
	@GetMapping("/getall")
	public ResponseEntity getAllQuestions() {
		return questionService.getAllQuestions();
	}
	
	

}
