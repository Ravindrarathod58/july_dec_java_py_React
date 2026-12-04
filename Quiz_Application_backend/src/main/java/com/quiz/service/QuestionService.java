package com.quiz.service;

import java.util.HashMap;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.quiz.dto.QuestionRequest;
import com.quiz.entity.Questions;
import com.quiz.entity.TopicEntity;
import com.quiz.repository.QuestionRepository;
import com.quiz.repository.TopicRepository;

@Service
public class QuestionService {
	@Autowired
	private TopicRepository topicRepo;
	@Autowired
	private QuestionRepository questionRepo;

	public ResponseEntity getAllQuestions() {
		
		List<Questions> questionList = questionRepo.findAll();
		return ResponseEntity.ok(questionList);
	}
	
	public ResponseEntity addQuestion(QuestionRequest request) {
		
		Optional<TopicEntity> topic = topicRepo.findById(request.getTopicId());
		if(topic.isPresent()) {
			Questions question = new Questions();
			question.setTitle(request.getTitle());
			question.setOption1(request.getOption1());
			question.setOption2(request.getOption2());
			question.setOption3(request.getOption3());
			question.setOption4(request.getOption4());
			question.setCorrectOption(request.getCorrectOption());
			question.setTopicId(topic.get());
			
			questionRepo.save(question);
			
			
			
			return ResponseEntity.status(HttpStatus.OK).body(new HashMap<String, String>().put("message", "Question added"));
		}
		
		return ResponseEntity.badRequest().body(new HashMap<String, String>().put("message","Topic not available"));
	}
}
