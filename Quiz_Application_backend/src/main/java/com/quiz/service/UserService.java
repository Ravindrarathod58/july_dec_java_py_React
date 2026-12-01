package com.quiz.service;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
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
	

}
