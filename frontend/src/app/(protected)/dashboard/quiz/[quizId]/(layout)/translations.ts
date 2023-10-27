export default {
  metadata: {
    title: "Quiz Home",
  },
  common: {
    home: "Home",
    edit: "Edit",
    cancel: "Cancel",
    save: "Save",
  },
  heading: {
    title: "Editor",
    description:
      "This is the editor page. You can update the quiz settings and introduction, and add questions here. The stepper below is a preview of the quiz.",
  },
  introduction: {
    title: "Introduction",
    input: {
      showCompanyLogo: {
        label: "Show company logo",
        noLogoTextHead: "Show your company logo here? Upload it in the",
        noLogoTextTail: "settings.",
      },
      text: {
        label: "Introduction",
        helperText:
          "This text will be shown to the user before the quiz starts",
      },
    },
    toast: {
      success: "Quiz updated successfully",
      error: "Something went wrong, please try again later",
    },
  },
  sidebar: {
    editor: "Editor",
    submissions: "Submissions",
    tiers: "Tiers",
    question: "Question",
    doQuiz: "Do Quiz",
  },
  editQuizDialog: {
    title: "Edit Quiz",
    message: "You can edit the title of your quiz here.",
    input: {
      title: {
        label: "Title",
        helperText: "This is the title of your quiz",
      },
    },
    toast: {
      success: "Quiz updated successfully",
      error: "Something went wrong, please try again later",
    },
  },
  addQuizBackground: {
    title: "Add background",
  },
  changeQuizBackground: {
    title: "Change background",
    toast: {
      success: "Background updated successfully",
      error: "Something went wrong, please try again later",
    },
  },
  deleteQuizBackground: {
    title: "Delete background",
    message: "Are you sure you want to delete this background?",
    toast: {
      success: "Background deleted successfully",
      error: "Something went wrong, please try again later",
    },
  },
  addQuestion: {
    title: "Add Question",
    toast: {
      success: "Question added successfully",
      error: "Something went wrong, please try again later",
    },
  },
  question: {
    title: "Question",
  },
} as const;
