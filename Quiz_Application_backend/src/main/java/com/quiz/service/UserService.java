package com.quiz.service;
import java.util.HashMap;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.quiz.dto.LoginRequest;
import com.quiz.dto.UserResponse;
import com.quiz.entity.User;
import com.quiz.repository.UserRepository;

@Service
public class UserService {

	@Autowired
	private UserRepository userRepository;
	
	public User getUser(int id) {
		return null;
	}
	
	public ResponseEntity register(User user) {
		
		User u = userRepository.findByEmail(user.getEmail());
		if(u != null) {
			return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("User Already Exist");
		}
		
		
		User user_1 = userRepository.save(user);
		
		
		return ResponseEntity.ok(user_1);
	}
	
	public ResponseEntity login(LoginRequest request) {
		
		User user = userRepository.findByEmail(request.getEmail());
		if(user == null) {
			return ResponseEntity.badRequest().body("User Not Found");
		}
		if(user.getPassword().trim().equals(request.getPassword().trim())) {
			
			UserResponse response = new UserResponse();
	    	response.setEmail(user.getEmail());
	    	response.setUserName(user.getUserName());
	    	response.setRole(user.getRole());
			
	    	return ResponseEntity.ok(response);
		}
		return ResponseEntity.badRequest().body(new HashMap<String, String>().put("message", "Login Failed"));
	}
	

}
