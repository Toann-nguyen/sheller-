import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { HeaderCreateInvitationAgencyDistribution } from "../header-create-invitation-agency";
import { BaseList2 } from "src/based/containers/base-list-2";
import { CreateAgencyDistributionContext, ProductListingsContext, ProductListingsProvider, useCreateAgencyDistributionContext } from "core-modules";
import { ListProductContainer } from "../create-agency-step-2/list-products/list-product";
import { ListProductContainerStep3 } from "./list-product-step-3";
import { ItemProductStep3 } from "./item-product-step-3";
import { ProductForAgencyModel } from "core-model";

interface IProps {
    step: number;
    setStep: (step: number) => void;
}

export const ContentAgencyDistributionContainerStep3 = observer(({
    step,
    setStep
}: IProps) => {
    const [t] = useTranslation('distribution-agency')
    return (
        <>
            <HeaderCreateInvitationAgencyDistribution />
            <ListProductContainerStep3 />
        
        </>
    )
})