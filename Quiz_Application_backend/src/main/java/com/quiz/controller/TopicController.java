package com.quiz.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.quiz.dto.TopicRequest;
import com.quiz.service.TopicService;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/topics")
public class TopicController {

    
	@Autowired
	private TopicService topicService;

 
	
    @PostMapping("/add")
	public ResponseEntity addTopic(@RequestBody TopicRequest request) {
		
		return topicService.add(request);
	}
	
    @GetMapping("/getall")
    public ResponseEntity getAllTopics() {
    	return topicService.getAllTopics();
    }
}
