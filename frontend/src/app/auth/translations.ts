export default {
  login: {
    text: {
      title: "Sign in to your account",
      description:
        "Welcome to Leadspotr! You can either sign in with your GitHub account or enter your email address to sign in.",
    },
    input: {
      email: {
        label: "Email address",
        helperText: "Please enter your email address",
      },
      password: {
        label: "Password",
        helperText: "Please enter your password",
      },
    },
    button: "Sign in",
    toast: {
      error: {
        generic: "Something went wrong. Please try again later.",
        noAccountFound:
          "No account found with this email. Please sign up first!",
        wrongPassword: "Wrong password. Please try again!",
      },
    },
    noAccount: {
      text: "Don't have an account?",
      link: "Sign up",
    },
    success: {
      title: "Success!",
      description:
        "We've sent you a magic link to your email. Please check your inbox and follow the instructions to sign in.",
      noEmailReceived: {
        title: "Didn't receive an email?",
        link: "Back to sign in",
      },
    },
  },
  signup: {
    text: {
      title: "Sign up for an account",
      description: "Welcome to Leadspotr! Fill in your details and signup!",
    },
    input: {
      email: {
        label: "Email address",
        helperText: "Please enter your email address",
      },
      fullName: {
        label: "Full name",
        helperText: "Please enter your full name",
      },
      password: {
        label: "Password",
        helperText: "Please enter your password",
      },
      companyName: {
        label: "Company name",
        helperText: "Please enter your company name",
      },
    },
    button: "Sign up",
    toast: {
      error: {
        generic: "Something went wrong. Please try again later.",
        accountAlreadyExists:
          "An account already exists with this email. Please sign in!",
      },
    },
    accountAlreadyExists: {
      text: "Already have an account?",
      link: "Sign in",
    },
    success: {
      title: "Success!",
      description:
        "We've sent you a magic link to your email. Please check your inbox and follow the instructions to sign in.",
      noEmailReceived: {
        title: "Didn't receive an email?",
        link: "Back to sign in",
      },
    },
  },
  verifyLogin: {
    loading: "Verifying login...",
    success: "Successfully logged in! Redirecting...",
    error: {
      generic: "Something went wrong. Please try again later.",
      invalidToken: "Invalid token! Please try logging in again.",
    },
    backToLogin: "Back to sign in",
  },
  acceptInvite: {
    text: {
      title: "Sign up for an account",
      description:
        "Welcome to Leadspotr! You have been invited to a team. Fill in your details and signup! We‘ll send a magic link to your email for login.",
    },
    input: {
      email: {
        label: "Email address",
        helperText: "Your email address",
      },
      fullName: {
        label: "Full name",
        helperText: "Please enter your full name",
      },
      token: {
        label: "Invite code",
        helperText: "Your invite code",
      },
    },
    button: "Sign up",
    toast: {
      error: {
        generic: "Something went wrong. Please try again later.",
        accountAlreadyExists:
          "An account already exists with this email. Please sign in!",
      },
    },
    accountAlreadyExists: {
      text: "Already have an account?",
      link: "Sign in",
    },
    success: {
      title: "Success!",
      description:
        "We've sent you a magic link to your email. Please check your inbox and follow the instructions to sign in.",
      noEmailReceived: {
        title: "Didn't receive an email?",
        link: "Back to sign in",
      },
    },
  },
} as const;
