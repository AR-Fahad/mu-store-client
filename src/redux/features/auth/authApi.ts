import baseApi from "@/redux/api/baseApi";

const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    signup: builder.mutation({
      query: (userInfo) => ({
        url: "/auth/signup",
        method: "POST",
        body: userInfo,
      }),
    }),
    verifyOtp: builder.mutation({
      query: (verifyInfo) => ({
        url: "/auth/verify-otp",
        method: "POST",
        body: verifyInfo,
      }),
    }),
    signin: builder.mutation({
      query: (authInfo) => ({
        url: "/auth/signin",
        method: "POST",
        body: authInfo,
      }),
    }),
    forgetPassword: builder.mutation({
      query: (forgetInfo) => ({
        url: "/auth/forget-password",
        method: "POST",
        body: forgetInfo,
      }),
    }),
    resetPassword: builder.mutation({
      query: (resetInfo) => ({
        url: "/auth/reset-password",
        method: "POST",
        body: resetInfo,
      }),
    }),
  }),
});

export const {
  useSignupMutation,
  useVerifyOtpMutation,
  useSigninMutation,
  useForgetPasswordMutation,
  useResetPasswordMutation,
} = authApi;
