from sqlalchemy import Column, Integer, String, Boolean, ForeignKey, DateTime
from sqlalchemy.orm import relationship, backref
from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    email = Column(String, unique=True, index=True)
    company_id = Column(Integer, ForeignKey("companies.id"))

    company = relationship("Company", backref=backref("users"))
    quizzes = relationship("Quiz", backref=backref("user"))


class Company(Base):
    __tablename__ = "companies"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    website = Column(String, nullable=True)
    logo_url = Column(String, nullable=True)
    stripe_customer_id = Column(String, nullable=True)
    api_key = Column(String, nullable=True)
    api_secret = Column(String, nullable=True)


class Quiz(Base):
    __tablename__ = "quizzes"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    slug = Column(String, unique=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    introduction = Column(String, nullable=True)
    show_company_logo = Column(Boolean, default=False)
    background_image_url = Column(String, nullable=True)
    main_color = Column(String, nullable=True)
    low_score_text = Column(String, nullable=True)
    medium_score_text = Column(String, nullable=True)
    high_score_text = Column(String, nullable=True)
    low_medium_cutoff = Column(Integer, nullable=True)
    medium_high_cutoff = Column(Integer, nullable=True)

    questions = relationship("Question", backref=backref("quiz"))
    submissions = relationship("Submission", backref=backref("quiz"))


class Question(Base):
    __tablename__ = "questions"

    id = Column(Integer, primary_key=True, index=True)
    text = Column(String)
    quiz_id = Column(Integer, ForeignKey("quizzes.id"))

    options = relationship("QuestionOption", backref=backref("question"))


class QuestionOption(Base):
    __tablename__ = "question_options"

    id = Column(Integer, primary_key=True, index=True)
    text = Column(String)
    score = Column(Integer)
    question_id = Column(Integer, ForeignKey("questions.id"))


class Submission(Base):
    __tablename__ = "submissions"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String)
    quiz_id = Column(Integer, ForeignKey("quizzes.id"))
    score = Column(Integer)
    submitted_date = Column(DateTime, nullable=True)

    answers = relationship("Answer", backref=backref("submission"))


class Answer(Base):
    __tablename__ = "answers"

    id = Column(Integer, primary_key=True, index=True)
    question_option_id = Column(Integer, ForeignKey("question_options.id"))
    question_id = Column(Integer, ForeignKey("questions.id"))
    submission_id = Column(Integer, ForeignKey("submissions.id"))
