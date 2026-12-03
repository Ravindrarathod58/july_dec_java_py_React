package com.quiz.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.quiz.entity.Questions;

public interface QuestionRepository extends JpaRepository<Questions,Integer > {

}
