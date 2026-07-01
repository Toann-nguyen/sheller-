import { CallStatus, CareCallCustomerProvider, useCallDataHook, useCareCallCustomerContext, useContactDetailContext, useStateCall } from 'core-modules';
import { observer } from 'mobx-react';
import { startTransition, useEffect } from 'react';
import { BeforeCallCustomerContainer } from './before-call-customer-container';
import { CallingCustomerContainer } from './calling-customer-container';
import { EndCallCustomerContainer } from './end-call-customer-container';

export const CallCustomerContainer = observer(() => {
    const { detail } = useContactDetailContext()

    return (
        <CareCallCustomerProvider detail={detail}>
            <div className="w-full h-full bg-blue-50">
                <CallCustomerStep />
            </div>
        </CareCallCustomerProvider>
    );
})

const CallCustomerStep = observer(() => {
    const { step, setStep } = useCareCallCustomerContext();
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
            return <BeforeCallCustomerContainer />;
        case 2:
            return <CallingCustomerContainer />;
        case 3:
            return <EndCallCustomerContainer />;
        default:
            return <BeforeCallCustomerContainer />;
    }
})