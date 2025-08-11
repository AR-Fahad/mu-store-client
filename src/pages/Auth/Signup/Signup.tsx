/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { set, useForm, type ErrorOption } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { toast } from "sonner";
import ReusableFormField from "@/components/Form/ReusableFormField";
import { Link, Navigate, useNavigate } from "react-router-dom";
import React, { useState, useEffect, useRef, type ErrorInfo } from "react";
import {
  useSignupMutation,
  useVerifyOtpMutation,
} from "@/redux/features/auth/authApi";
import { showError } from "@/utils/showError";

// Define the type for the form data
interface SignupFormValues {
  name: string;
  email: string;
  phone: string;
  address: string;
  password: string;
}

// Define the type for the OTP form data
interface OtpFormValues {
  otp: string;
}

export function Signup() {
  const [step, setStep] = useState<"signup" | "otp">("signup");
  const [timer, setTimer] = useState(300); // 5 minutes in seconds
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const navigate = useNavigate();
  const [signup] = useSignupMutation();
  const [verifyOtp] = useVerifyOtpMutation();
  const [token, setToken] = useState();

  // Signup form setup
  const signupForm = useForm<SignupFormValues>();

  // OTP form setup
  const otpForm = useForm<OtpFormValues>();

  // Countdown timer logic
  useEffect(() => {
    if (step === "otp") {
      timerRef.current = setInterval(() => {
        setTimer((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [step]);

  // Formats seconds into a M:SS format
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? "0" : ""}${remainingSeconds}`;
  };

  // Handler for the initial signup form submission
  async function onSignupSubmit(values: SignupFormValues) {
    const toastId = toast.loading("Sending Otp");
    try {
      console.log("Sending signup data to backend:", values);
      // Replace with your actual API call to initiate signup and send OTP
      const response = await signup(values).unwrap();

      setToken(response?.token);

      // Simulate a successful API response
      await new Promise((resolve) => setTimeout(resolve, 2000));

      toast.success("OTP sent to your email!", {
        description: "Please check your inbox to verify your account.",
        id: toastId,
      });
      setStep("otp");
      setTimer(300); // Reset timer for the OTP step
    } catch (error: any) {
      showError(error, toastId);
    }
  }

  // Handler for the OTP verification submission
  async function onOtpSubmit(values: OtpFormValues) {
    const toastId = toast.loading("Registering an account");
    try {
      console.log("Verifying OTP:", values.otp);
      // Replace with your actual API call to verify the OTP
      const response = await verifyOtp({ token, otp: values.otp }).unwrap();

      // Simulate a successful API response
      await new Promise((resolve) => setTimeout(resolve, 2000));

      toast.success("Account verified successfully!", { id: toastId });
      navigate("/signin"); // Redirect to sign-in page on success
    } catch (error) {
      showError(error, toastId);
    }
  }

  // Conditional Rendering: Show OTP form if step is 'otp'
  if (step === "otp") {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100">
        <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-center">Verify Your Email</h2>
          <p className="text-center text-gray-600">
            An OTP has been sent to your email. Please submit it within{" "}
            <span className="font-semibold text-blue-900">
              {formatTime(timer)}
            </span>
          </p>
          <Form {...otpForm}>
            <form
              onSubmit={otpForm.handleSubmit(onOtpSubmit)}
              className="space-y-4"
            >
              <ReusableFormField
                control={otpForm.control}
                label="OTP"
                name="otp"
                placeholder="Enter the 6-digit OTP"
                required
              />
              <Button type="submit" className="w-full" disabled={timer === 0}>
                Verify OTP
              </Button>
            </form>
          </Form>
          {timer === 0 && <Navigate to="/signup" />}
        </div>
      </div>
    );
  }

  // Default: Render the main signup form
  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center">Create an Account</h2>
        <div className="text-center">
          <Link
            to="/seller-signup"
            className="text-sm font-semibold text-purple-600 hover:underline"
          >
            Or sign up as a seller
          </Link>
        </div>
        <Form {...signupForm}>
          <form
            onSubmit={signupForm.handleSubmit(onSignupSubmit)}
            className="space-y-5"
          >
            <ReusableFormField
              required
              control={signupForm.control}
              label="Name"
              name="name"
              placeholder="Enter your full name"
            />
            <ReusableFormField
              required
              control={signupForm.control}
              label="Email"
              name="email"
              placeholder="Enter your email"
              type="email"
            />
            <ReusableFormField
              required
              control={signupForm.control}
              label="Phone"
              name="phone"
              placeholder="Enter your phone number"
            />
            <ReusableFormField
              control={signupForm.control}
              label="Address"
              name="address"
              placeholder="Enter your address"
            />
            <ReusableFormField
              control={signupForm.control}
              label="Password"
              name="password"
              placeholder="Enter password"
              isPassword
            />
            <Button type="submit" className="w-full m">
              Sign Up
            </Button>
            <div className="mt-4 text-center text-sm">
              <p className="text-gray-600">
                Already have an account?{" "}
                <Link
                  to="/signin"
                  className="text-blue-900 hover:underline font-semibold"
                >
                  Sign In
                </Link>
              </p>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
