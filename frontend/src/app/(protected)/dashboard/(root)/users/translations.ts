export default {
  metadata: {
    title: "User settings",
  },
  common: {
    home: "Home",
  },
  heading: {
    title: "User settings",
    description:
      "Update your personal details here. Note that you cannot change your email address.",
  },
  card: {
    title: "Personal details",
  },
  toast: {
    success: "User details updated successfully.",
    error: "User details update failed.",
  },
  input: {
    name: {
      label: "Full name",
      helperText: "Your full name",
    },
    email: {
      label: "Email",
      helperText: "Your email address",
    },
  },
} as const;
