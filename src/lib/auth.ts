import { betterAuth } from "better-auth";
import { jwt } from "better-auth/plugins";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { db } from "./mongodb";

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  trustedOrigins: ["https://dhomoni-client.vercel.app"],
  database: mongodbAdapter(db),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },

  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "donor",
        input: false,
      },
      status: {
        type: "string",
        required: false,
        defaultValue: "active",
        input: false,
      },

      bloodGroup: { type: "string", required: true },
      district: { type: "string", required: true },
      upazila: { type: "string", required: true },
    },
  },

  plugins: [
    jwt({
      jwt: {
        expirationTime: "15m",

        definePayload: ({ user }) => ({ id: user.id, email: user.email }),
      },
    }),
  ],
});
