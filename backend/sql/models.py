from sqlalchemy import Boolean, Column, ForeignKey, Integer, String
from sqlalchemy.orm import relationship
from .database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    email = Column(String, unique=True, index=True)
    avatar = Column(String)
    role = Column(String)

    quizzes = relationship("Quiz", back_populates="user")
    submissions = relationship("Submission", back_populates="user")
    answers = relationship("Answer", back_populates="user")


class Quiz(Base):
    __tablename__ = "quizzes"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    description = Column(String)
    user_id = Column(Integer, ForeignKey("users.id"))
    user = relationship("User", back_populates="quizzes")

    questions = relationship("Question", back_populates="quiz")
    submissions = relationship("Submission", back_populates="quiz")
    score_tiers = relationship("ScoreTier", back_populates="quiz")


class Question(Base):
    __tablename__ = "questions"

    id = Column(Integer, primary_key=True, index=True)
    text = Column(String)
    quiz_id = Column(Integer, ForeignKey("quizzes.id"))
    quiz = relationship("Quiz", back_populates="questions")
    choices = relationship("Choice", back_populates="question")
    answers = relationship("Answer", back_populates="question")


class Choice(Base):
    __tablename__ = "choices"

    id = Column(Integer, primary_key=True, index=True)
    text = Column(String)
    weight = Column(Integer)
    question_id = Column(Integer, ForeignKey("questions.id"))
    question = relationship("Question", back_populates="choices")
    answers = relationship("Answer", back_populates="choice")


class Submission(Base):
    __tablename__ = "submissions"

    id = Column(Integer, primary_key=True, index=True)
    quiz_id = Column(Integer, ForeignKey("quizzes.id"))
    quiz = relationship("Quiz", back_populates="submissions")
    user_id = Column(Integer, ForeignKey("users.id"))
    user = relationship("User", back_populates="submissions")
    score = Column(Integer)
    answers = relationship("Answer", back_populates="submission")


class Answer(Base):
    __tablename__ = "answers"

    id = Column(Integer, primary_key=True, index=True)
    choice_id = Column(Integer, ForeignKey("choices.id"))
    choice = relationship("Choice", back_populates="answers")
    question_id = Column(Integer, ForeignKey("questions.id"))
    question = relationship("Question", back_populates="answers")
    user_id = Column(Integer, ForeignKey("users.id"))
    user = relationship("User", back_populates="answers")
    submission_id = Column(Integer, ForeignKey("submissions.id"))
    submission = relationship("Submission", back_populates="answers")


class ScoreTier(Base):
    __tablename__ = "score_tiers"

    id = Column(Integer, primary_key=True, index=True)
    quiz_id = Column(Integer, ForeignKey("quizzes.id"))
    quiz = relationship("Quiz", back_populates="score_tiers")
    min_score = Column(Integer)
    max_score = Column(Integer)
    text = Column(String)
