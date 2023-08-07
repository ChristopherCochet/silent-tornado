export default {
  metadata: {
    title: "Do Quiz",
  },
  stepper: {
    quizIntroductionCard: {
      button: "Take Quiz!",
    },
    quizSubmitCard: {
      title: "Your report is ready!",
      description:
        "Enter your email address to see how you did and get a customized report of your answers.",
      input: {
        email: {
          label: "Email",
          helperText: "Please enter your email address",
        },
      },
      toast: {
        success: "Your report has been sent to your email address.",
        error:
          "There was an error sending your report. Please try again later.",
      },
      button: "Send report",
    },
    quizCompleteCard: {
      title: "Congrats, you have completed the quiz!",
      description:
        "Thank you for participating. An email with your results has been sent to you.",
    },
  },
} as const;
