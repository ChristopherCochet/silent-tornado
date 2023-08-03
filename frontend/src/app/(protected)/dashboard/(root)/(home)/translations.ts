export default {
  metadata: {
    title: "Home",
  },
  common: {
    edit: "Edit",
    delete: "Delete",
    cancel: "Cancel",
    create: "Create",
  },
  heading: {
    title: "Quizzes",
    description:
      "The quizzes you have created are displayed here. You have created {quizCount} out of {quizCap} quizzes. If you exceed the limit, you will not be able to create more quizzes before you delete some.",
  },
  quizzesEmpty: {
    message: "Welcome to Leadspotr! Create your first quiz to get started.",
  },
  capExceededAlert: {
    message:
      "You have reached the maximum number of quizzes you can create. Please delete some quizzes to create more.",
  },
  createQuizDialog: {
    title: "Create quiz",
    message: "Enter the title of the quiz you want to create.",
    input: {
      title: {
        label: "Title",
        helperText: "The title of the quiz",
      },
    },
    toast: {
      success: "Quiz created successfully",
      error: "Something went wrong while creating the quiz",
    },
  },
  deleteQuizDialog: {
    title: "Delete quiz",
    message: "Are you sure you want to delete this quiz?",
    toast: {
      success: "Quiz deleted successfully",
      error: "Something went wrong while deleting the quiz",
    },
  },
} as const;
