package com.quiz.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter
public class Questions {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int questionId;
	private String title;
	private String option1;
	private String option2;
	private String option3;
	private String option4;
	private String correctOption;
	
//	foreign key (id) referenced topic(id)
	@ManyToOne
	@JoinColumn(name="id")
	private TopicEntity topicId;
	
}
