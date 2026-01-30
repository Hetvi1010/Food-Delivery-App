'use client';

import AppButton from '@/src/atoms/AppButton';
import FormTitle from '@/src/components/signin/FormTitle';
import OTPInput from '@/src/components/signin/VerifyOTP';
import { toast } from 'sonner';

export default function VerifyCodeForm({
    onVerified,
}: {
    onVerified: () => void;
}): React.JSX.Element {
    return (
        <>
            <FormTitle
                title="Verification"
                subtitle="Enter the code sent to your email"
            />

            <OTPInput />

            <AppButton
                className="mt-6"
                onClick={() => {
                    toast.success('Code verified');
                    onVerified();
                }}
            >
                VERIFY
            </AppButton>
        </>
    );
}
