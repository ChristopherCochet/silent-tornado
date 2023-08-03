export default {
  metadata: {
    title: "Company settings",
  },
  common: {
    home: "Home",
  },
  heading: {
    title: "Company settings",
    description: "Update your company details here.",
  },
  card: {
    title: "Company details",
  },
  detailsForm: {
    input: {
      name: {
        label: "Company name",
        helperText: "The name of your company",
      },
      website: {
        label: "Company website",
        helperText: "The website of your company",
      },
    },
    toast: {
      success: "Company details updated successfully.",
      error: "Company details update failed.",
    },
  },
  logoSettings: {
    input: {
      helperText: "The logo of your company",
    },
    toast: {
      update: {
        success: "Company logo updated successfully.",
        error: "Company logo update failed.",
      },
      delete: {
        success: "Company logo deleted successfully.",
        error: "Company logo delete failed.",
      },
    },
  },
  capContainer: {
    quiz: {
      alert:
        "You have reached your limit of quizzes. Please delete some quizzes to create more.",
      input: {
        label: "Quiz cap",
        helperText: "Number of quizzes left to create",
      },
    },
    submission: {
      alert:
        "You have reached your limit of submissions for this month. You can either wait for the next month or delete some submissions so that your leads can submit more.",
      input: {
        label: "Submission cap",
        helperText: "Number of submissions left for this month",
      },
    },
  },
} as const;
