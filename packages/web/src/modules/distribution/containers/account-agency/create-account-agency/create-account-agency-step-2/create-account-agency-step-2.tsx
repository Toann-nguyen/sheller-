import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { FooterCreateAccountAgencyStep2 } from "src/modules/distribution/components/account-agency/create-account-agency/footer-create-account-agency-step-2";
import { ButtonBase, IconBase } from "web-components";
import { SelectCompanyContainer } from "./select-company-container";
import { ItemInforAccountAgency } from "./item-infor-account-agency";
import { ContractDistribution } from "./contract-distribution";
import { ProductServices } from "./list-product-step-2/product-services";
import { ProductException } from "./product-exception";
import { useCreateAccountAgencyContext } from "core-modules";
import { AutomaticSystemLink } from "./automatic-system-link/automatic-system-link";


interface IProps {
    step: number;
    setStep: (step: number) => void;
    context: any;
}

export const CreateAccountAgencyStep2 = observer(({
    step,
    setStep,
    context
}: IProps) => {
    const [t] = useTranslation('distribution-account-agency')
    const { data } = useCreateAccountAgencyContext();
    return (
        <div>
            <div>
                <ItemInforAccountAgency item={data} />
                <AutomaticSystemLink />
                <ContractDistribution />
                <ProductServices />
                <ProductException />
            </div>
            <FooterCreateAccountAgencyStep2 context={context} />
        </div>
    )
})