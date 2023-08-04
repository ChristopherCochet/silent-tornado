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
} as const;
