package com.quiz.service;

import java.sql.Date;
import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import com.quiz.QuizApplicationBackendApplication;
import com.quiz.controller.TopicController;
import com.quiz.dto.TopicRequest;
import com.quiz.entity.TopicEntity;
import com.quiz.repository.TopicRepository;

@Service
public class TopicService {


  
	@Autowired
	private TopicRepository topicRepo;

	
	public ResponseEntity getAllTopics() {
		
	 List<TopicEntity> topicList = topicRepo.findAll();
		
		return ResponseEntity.ok(topicList);
	}
	
	public ResponseEntity add(TopicRequest request) {
		
		TopicEntity topic = new TopicEntity();
		topic.setTitle(request.getTitle());
		topic.setDescription(request.getDescription());
		topic.setCreatedAt(LocalDate.now());
		topicRepo.save(topic);		
		return ResponseEntity.ok(new HashMap<String, String>().put("message", "Topic Created"));
	}
	
	public ResponseEntity delete(int id) {
		
		if(topicRepo.existsById(id)) {
			topicRepo.deleteById(id);
			
			return ResponseEntity.ok(new HashMap<String, String>().put("message", "Topic Deleted"));
		}
		
		return ResponseEntity.badRequest().body(new HashMap<String, String>().put("message", "Topic Not Found"));
	}
	
	public ResponseEntity update(int id, TopicRequest request) {
		
			Optional<TopicEntity> topic = topicRepo.findById(id);
			if(topic.isPresent()) {
				TopicEntity e = topic.get();
				e.setDescription(request.getDescription());
				e.setTitle(request.getTitle());
				
				topicRepo.save(e);
				
				return ResponseEntity.ok(new HashMap<String, String>().put("message", "Topic Updated"));
			}
		
		 return ResponseEntity.badRequest().body(new HashMap<String, String>().put("message", "Topic not found"));
	}
}
