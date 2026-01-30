"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useForm } from "@tanstack/react-form";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import AppButton from "@/src/atoms/AppButton";
import TextInput from "@/src/atoms/TextInput";
import { useAuthStore } from "@/src/store/auth-store";
import { DUMMY_USER } from "@/src/lib/dummy-auth";
import FormContainer from "./FormContainer";
import FormTitle from "./FormTitle";
import OTPInput from "./VerifyOTP";

/*  TYPES  */
type Screen = "LOGIN" | "SIGNUP" | "OTP";

/*  VALIDATORS  */
const required = (label: string) => (value: string) =>
    !value ? `${label} is required` : undefined;

const emailValidator = (value: string) =>
    !/^\S+@\S+\.\S+$/.test(value)
        ? "Enter a valid email address"
        : undefined;

/*  COMPONENT  */
export default function SignInForm(): React.JSX.Element {
    const [screen, setScreen] = useState<Screen>("LOGIN");
    const [show, setShow] = useState(false);
    const login = useAuthStore((s) => s.login);
    const router = useRouter();

    /*  LOGIN FORM  */
    const loginForm = useForm({
        defaultValues: {
            email: "",
            password: "",
        },
        onSubmit: async ({ value }) => {
            const { email, password } = value;
            if (
                email !== DUMMY_USER.email ||
                password !== DUMMY_USER.password
            ) {
                toast.error("Invalid email or password");
                return;
            }
            toast.success("OTP sent to your email");
            setScreen("OTP");
        },
    });

    /*  SIGNUP FORM  */
    const signupForm = useForm({
        defaultValues: {
            name: "",
            email: "",
            password: "",
            confirmPassword: "",
        },
        onSubmit: async () => {
            toast.success("OTP sent for verification");
            setScreen("OTP");
        },
    });

    return (
        <FormContainer>
            <AnimatePresence mode="wait">
                <motion.div
                    key={screen}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.35 }}
                >
                    {/*  LOGIN  */}
                    {screen === "LOGIN" && (
                        <>
                            <FormTitle
                                title="Log In"
                                subtitle="Please sign in to your existing account"
                            />

                            <form
                                className="space-y-4"
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    loginForm.handleSubmit();
                                }}
                            >
                                {/* Email */}
                                <loginForm.Field
                                    name="email"
                                    validators={{
                                        onChange: ({ value }) =>
                                            required("Email")(value) ||
                                            emailValidator(value),
                                    }}
                                >
                                    {(field) => (
                                        <div>
                                            <TextInput
                                                placeholder="Email"
                                                value={field.state.value}
                                                onChange={(e) =>
                                                    field.handleChange(
                                                        e.target.value
                                                    )
                                                }
                                            />
                                            {field.state.meta.errors && (
                                                <p className="mt-1 text-xs text-red-500">
                                                    {
                                                        field.state.meta
                                                            .errors
                                                    }
                                                </p>
                                            )}
                                        </div>
                                    )}
                                </loginForm.Field>

                                {/* Password */}
                                <loginForm.Field
                                    name="password"
                                    validators={{
                                        onChange: ({ value }) =>
                                            !value
                                                ? "Password is required"
                                                : value.length < 6
                                                    ? "Password must be at least 6 characters"
                                                    : undefined,
                                    }}
                                >
                                    {(field) => (
                                        <div className="relative">
                                            <TextInput
                                                type={
                                                    show
                                                        ? "text"
                                                        : "password"
                                                }
                                                placeholder="Password"
                                                value={field.state.value}
                                                onChange={(e) =>
                                                    field.handleChange(
                                                        e.target.value
                                                    )
                                                }
                                            />
                                            <button
                                                type="button"
                                                className="absolute right-3 top-3 text-gray-500"
                                                onClick={() =>
                                                    setShow(!show)
                                                }
                                            >
                                                {show ? (
                                                    <EyeOff size={18} />
                                                ) : (
                                                    <Eye size={18} />
                                                )}
                                            </button>

                                            {field.state.meta.errors && (
                                                <p className="mt-1 text-xs text-red-500">
                                                    {
                                                        field.state.meta
                                                            .errors
                                                    }
                                                </p>
                                            )}
                                        </div>
                                    )}
                                </loginForm.Field>

                                <AppButton type="submit">
                                    LOG IN
                                </AppButton>

                                <div className="flex items-center justify-between text-sm">
                                    <motion.button
                                        type="button"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                        className="text-orange-500 hover:underline"
                                        onClick={() => router.push("/forgot-password")}
                                    >
                                        Forgot Password?
                                    </motion.button>

                                    <p className="text-gray-500">
                                        Don’t have an account?{" "}
                                        <motion.span
                                            whileHover={{ scale: 1.05 }}
                                            className="cursor-pointer text-orange-500 font-medium"
                                            onClick={() => setScreen("SIGNUP")}
                                        >
                                            SIGN UP
                                        </motion.span>
                                    </p>
                                </div>

                            </form>
                        </>
                    )}

                    {/*  SIGNUP  */}
                    {screen === "SIGNUP" && (
                        <>
                            <FormTitle
                                title="Sign Up"
                                subtitle="Please sign up to get started"
                            />

                            <form
                                className="space-y-4"
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    signupForm.handleSubmit();
                                }}
                            >
                                {/* Name */}
                                <signupForm.Field
                                    name="name"
                                    validators={{
                                        onChange: ({ value }) =>
                                            required("Name")(value),
                                    }}
                                >
                                    {(field) => (
                                        <div>
                                            <TextInput
                                                placeholder="Name"
                                                value={field.state.value}
                                                onChange={(e) =>
                                                    field.handleChange(
                                                        e.target.value
                                                    )
                                                }
                                            />
                                            {field.state.meta.errors && (
                                                <p className="text-xs text-red-500 mt-1">
                                                    {
                                                        field.state.meta
                                                            .errors
                                                    }
                                                </p>
                                            )}
                                        </div>
                                    )}
                                </signupForm.Field>

                                {/* Email */}
                                <signupForm.Field
                                    name="email"
                                    validators={{
                                        onChange: ({ value }) =>
                                            required("Email")(value) ||
                                            emailValidator(value),
                                    }}
                                >
                                    {(field) => (
                                        <div>
                                            <TextInput
                                                placeholder="Email"
                                                value={field.state.value}
                                                onChange={(e) =>
                                                    field.handleChange(
                                                        e.target.value
                                                    )
                                                }
                                            />
                                            {field.state.meta.errors && (
                                                <p className="text-xs text-red-500 mt-1">
                                                    {
                                                        field.state.meta
                                                            .errors
                                                    }
                                                </p>
                                            )}
                                        </div>
                                    )}
                                </signupForm.Field>

                                {/* Password */}
                                <signupForm.Field
                                    name="password"
                                    validators={{
                                        onChange: ({ value }) =>
                                            !value
                                                ? "Password is required"
                                                : value.length < 6
                                                    ? "Password must be at least 6 characters"
                                                    : undefined,
                                    }}
                                >
                                    {(field) => (
                                        <div>
                                            <TextInput
                                                type="password"
                                                placeholder="Password"
                                                value={field.state.value}
                                                onChange={(e) =>
                                                    field.handleChange(
                                                        e.target.value
                                                    )
                                                }
                                            />
                                            {field.state.meta.errors && (
                                                <p className="text-xs text-red-500 mt-1">
                                                    {
                                                        field.state.meta
                                                            .errors
                                                    }
                                                </p>
                                            )}
                                        </div>
                                    )}
                                </signupForm.Field>

                                {/* Confirm Password */}
                                <signupForm.Field
                                    name="confirmPassword"
                                    validators={{
                                        onChange: ({
                                            value,
                                            fieldApi,
                                        }) =>
                                            value !==
                                                fieldApi.form.getFieldValue(
                                                    "password"
                                                )
                                                ? "Passwords do not match"
                                                : undefined,
                                    }}
                                >
                                    {(field) => (
                                        <div>
                                            <TextInput
                                                type="password"
                                                placeholder="Re-type Password"
                                                value={field.state.value}
                                                onChange={(e) =>
                                                    field.handleChange(
                                                        e.target.value
                                                    )
                                                }
                                            />
                                            {field.state.meta.errors && (
                                                <p className="text-xs text-red-500 mt-1">
                                                    {
                                                        field.state.meta
                                                            .errors
                                                    }
                                                </p>
                                            )}
                                        </div>
                                    )}
                                </signupForm.Field>

                                <AppButton type="submit">
                                    SIGN UP
                                </AppButton>

                                <p className="text-center text-sm text-gray-500">
                                    Already have an account?{" "}
                                    <span
                                        className="cursor-pointer text-orange-500 font-medium"
                                        onClick={() =>
                                            setScreen("LOGIN")
                                        }
                                    >
                                        LOG IN
                                    </span>
                                </p>
                            </form>
                        </>
                    )}

                    {/*  OTP  */}
                    {screen === "OTP" && (
                        <>
                            <FormTitle
                                title="Verification"
                                subtitle="Enter the 4-digit code sent to you"
                            />

                            <OTPInput />

                            <AppButton
                                className="mt-6"
                                onClick={() => {
                                    login();
                                    toast.success("Authentication successful");
                                    router.push("/onboarding");
                                }}
                            >
                                VERIFY
                            </AppButton>

                        </>
                    )}
                </motion.div>
            </AnimatePresence>
        </FormContainer>
    );
}
