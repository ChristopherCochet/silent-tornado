export type Environment = "development" | "production";

export const environment: Environment =
  ((process.env.NEXT_PUBLIC_APP_ENV || process.env.APP_ENV) as Environment) ||
  "development";

const envConfigs = {
  development: {
    api: "http://api.leadspotr.local:8000",
    app: "http://app.leadspotr.local:3000",
  },
  production: {
    api: "https://api.leadspotr.com",
    app: "https://app.leadspotr.com",
  },
};

export const config = {
  ...envConfigs[environment],
  features: {
    fileUpload: environment === "production",
  },
  authProviders: {
    github: true,
    passwordless: true,
    withEmailPassword: true,
  },
  image: {
    sizes: {
      logo: {
        width: 100,
        height: 100,
      },
      thumbnail: {
        width: 320,
        height: 180,
      },
    },
  },
};
