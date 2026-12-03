package com.quiz.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class QuestionRequest {
	private String title;
	private String option1;
	private String option2;
	private String option3;
	private String option4;
	private String correctOption;
	private int topicId;
}
