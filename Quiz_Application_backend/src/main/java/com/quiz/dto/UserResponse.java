package com.quiz.dto;

import com.quiz.enums.RoleType;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserResponse {
	private String userName;
	private String email;
	private RoleType role;
}
