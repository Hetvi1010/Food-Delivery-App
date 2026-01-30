'use client';

import { useForm } from '@tanstack/react-form';
import AppButton from '@/src/atoms/AppButton';
import TextInput from '@/src/atoms/TextInput';
import FormTitle from '@/src/components/signin/FormTitle';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

export default function ResetPasswordForm(): React.JSX.Element {
    const router = useRouter();

    const form = useForm({
        defaultValues: {
            password: '',
            confirmPassword: '',
        },
        onSubmit: async () => {
            toast.success('Password changed successfully');
            router.push('/login');
        },
    });

    return (
        <>
            <FormTitle
                title="Reset Password"
                subtitle="Create a new password for your account"
            />

            <form
                className="space-y-4"
                onSubmit={(e) => {
                    e.preventDefault();
                    form.handleSubmit();
                }}
            >
                <form.Field name="password">
                    {(field) => (
                        <TextInput
                            type="password"
                            placeholder="New Password"
                            value={field.state.value}
                            onChange={(e) =>
                                field.handleChange(e.target.value)
                            }
                        />
                    )}
                </form.Field>

                <form.Field name="confirmPassword">
                    {(field) => (
                        <TextInput
                            type="password"
                            placeholder="Confirm Password"
                            value={field.state.value}
                            onChange={(e) =>
                                field.handleChange(e.target.value)
                            }
                        />
                    )}
                </form.Field>

                <AppButton type="submit">
                    CHANGE PASSWORD
                </AppButton>
            </form>
        </>
    );
}
