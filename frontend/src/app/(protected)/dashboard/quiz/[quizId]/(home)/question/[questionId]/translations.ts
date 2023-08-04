export default {
  metadata: {
    title: "Question {questionIndex}",
  },
  heading: {
    title: "Editor",
    description:
      "This is the editor page. You can update the quiz settings and introduction, and add questions here. The stepper below is a preview of the quiz.",
  },
  editQuestion: {
    input: {
      text: {
        label: "Question text",
      },
    },
    toast: {
      success: "Question updated successfully",
      error: "Question update failed",
    },
  },
  addAnswerOption: {
    title: "Add answer option",
    toast: {
      success: "Answer option added successfully",
      error: "Something went wrong, please try again",
    },
  },
  editAnswerOption: {
    input: {
      text: {
        label: "Answer option",
      },
      score: {
        label: "Score",
      },
    },
    toast: {
      success: "Answer option updated successfully",
      error: "Something went wrong, please try again",
    },
  },
  deleteAnswerOption: {
    toast: {
      success: "Answer option deleted successfully",
      error: "Something went wrong, please try again",
    },
  },
} as const;
