package com.quiz.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.quiz.dto.LoginRequest;
import com.quiz.dto.UserRequest;
import com.quiz.dto.UserResponse;
import com.quiz.entity.User;
import com.quiz.enums.RoleType;
import com.quiz.service.UserService;
@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/user")
public class UserController {
	@Autowired
	private UserService userService;

    @PostMapping("/register")
	public ResponseEntity registerUser(@RequestBody UserRequest request) {
		
		User user = new User();
		
		user.setUserName(request.getUserName());
		user.setPassword(request.getPassword());
		user.setEmail(request.getEmail());
		user.setRole(RoleType.ADMIN);
		
		return userService.register(user);
		
	}
    
    @PostMapping("/login")
    public ResponseEntity loginUser(@RequestBody LoginRequest request) {
    	System.out.print(request.getEmail() + " "+ request.getPassword());
    	return userService.login(request);
    }
	
}
