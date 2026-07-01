import { CreateAccountAgencyContextProvider, useCreateAccountAgencyContext } from "core-modules";
import { observer } from "mobx-react";
import { HeaderCreateAccountAgency } from "src/modules/distribution/components/account-agency/create-account-agency/header-create-account-agency";
import { CreateAccountAgencyStep1 } from "./create-account-agency-step-1/create-account-agency-step-1";
import { CreateAccountAgencyStep2 } from "./create-account-agency-step-2/create-account-agency-step-2";

interface IProps {
    context: any;
}

export const AccountAgencyCreateContainer = observer(({
    context
}: IProps) => {

    return (
        <CreateAccountAgencyContextProvider>
            <CreateAccountAgency context={context} />
        </CreateAccountAgencyContextProvider>
    )
})

export const CreateAccountAgency = observer(({
    context
}) => {

    const { data } = useCreateAccountAgencyContext();

    return (
        <div className="flex flex-col">
            <HeaderCreateAccountAgency />
            {data.step == 1 && <CreateAccountAgencyStep1 step={data.step} setStep={data.setStep} context={context} />}
            {data.step == 2 && <CreateAccountAgencyStep2 step={data.step} setStep={data.setStep} context={context} />}
        </div>
    )
})