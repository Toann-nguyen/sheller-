import { CreateLegalProvider } from "core-modules";
import { observer } from "mobx-react";
import { CreateLegalRepresentative } from "../containers/legal-representative/create-legal-representative";

interface Iprops {
}

export const LegalRepresentativeScreen = observer(({ }: Iprops) => {

    return (
        <CreateLegalProvider>
           <CreateLegalRepresentative />
        </CreateLegalProvider>
    )
})