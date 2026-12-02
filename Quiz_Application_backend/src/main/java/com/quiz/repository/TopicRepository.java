package com.quiz.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.quiz.entity.TopicEntity;

public interface TopicRepository extends JpaRepository<TopicEntity, Integer> {
	
}
