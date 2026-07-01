import { CallStatus, CareCallContactProvider, useCallDataHook, useCareCallContactContext, useContactDetailContext, useStateCall } from 'core-modules';
import { observer } from 'mobx-react';
import { startTransition, useEffect } from 'react';
import { BeforeCallContactContainer } from './before-call-contact-container';
import { CallingContactContainer } from './calling-contact-container';
import { EndCallContactContainer } from './end-call-contact-container';

export const CallContactContainer = observer(() => {
    const { detail } = useContactDetailContext()

    return (
        <CareCallContactProvider detail={detail}>
            <div className="w-full h-full bg-gray-25">
                <CallContactStep />
            </div>
        </CareCallContactProvider>
    );
})

const CallContactStep = observer(() => {
    const { step, setStep } = useCareCallContactContext();
    const { status, } = useStateCall();
    const { toContact } = useCallDataHook();
    const { detail } = useContactDetailContext()
    useEffect(() => {
        if (toContact?.id !== detail?.id) return;
        if (status === CallStatus.RINGRING || status === CallStatus.INITIAL || status === CallStatus.CREATED) {
            startTransition(() => {
                setStep(2)
            })
        }
        if (CallStatus.TERMINATED === status || CallStatus.REJECTING === status) {
            startTransition(() => {
                setStep(3)
            })
        }

    }, [status])
    switch (step) {
        case 1:
            return <BeforeCallContactContainer />;
        case 2:
            return <CallingContactContainer />;
        case 3:
            return <EndCallContactContainer />;
        default:
            return <BeforeCallContactContainer />;
    }
})