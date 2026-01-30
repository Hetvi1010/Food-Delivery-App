'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import FormContainer from '@/src/components/signin/FormContainer';
import FormTitle from '@/src/components/signin/FormTitle';
import VerifyCodeForm from './VerifyCodeForm';
import ResetPasswordForm from './ResetPasswordForm';
import { toast } from 'sonner';
import AppButton from '@/src/atoms/AppButton';
import TextInput from '@/src/atoms/TextInput';
import { useForm } from '@tanstack/react-form';

type Step = 'EMAIL' | 'CODE' | 'RESET';

export default function ForgotPasswordForm(): React.JSX.Element {
    const [step, setStep] = useState<Step>('EMAIL');

    const emailForm = useForm({
        defaultValues: { email: '' },
        onSubmit: async () => {
            toast.success('Verification code sent to your email');
            setStep('CODE');
        },
    });

    return (
        <FormContainer>
            <AnimatePresence mode="wait">
                <motion.div
                    key={step}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.35 }}
                >
                    {step === 'EMAIL' && (
                        <>
                            <FormTitle
                                title="Forgot Password"
                                subtitle="Enter your email to receive a verification code"
                            />

                            <form
                                className="space-y-4"
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    emailForm.handleSubmit();
                                }}
                            >
                                <emailForm.Field name="email">
                                    {(field) => (
                                        <TextInput
                                            placeholder="Email"
                                            value={field.state.value}
                                            onChange={(e) =>
                                                field.handleChange(
                                                    e.target.value
                                                )
                                            }
                                        />
                                    )}
                                </emailForm.Field>

                                <AppButton type="submit">
                                    SEND CODE
                                </AppButton>
                            </form>
                        </>
                    )}

                    {step === 'CODE' && (
                        <VerifyCodeForm
                            onVerified={() => setStep('RESET')}
                        />
                    )}

                    {step === 'RESET' && (
                        <ResetPasswordForm />
                    )}
                </motion.div>
            </AnimatePresence>
        </FormContainer>
    );
}
