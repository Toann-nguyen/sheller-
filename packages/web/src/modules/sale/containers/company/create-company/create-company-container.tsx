import { CreateCompanyProvider } from "core-modules";
import { observer } from "mobx-react";
import { FooterCreateCompany } from "src/modules/sale/components/company/create-company/footer-create-compant";
import { HeaderCreateCompany } from "../../../components/company/create-company/header-create-compant";
import { ContentCreateCompany } from "./content-create-company";
interface IProps {
    context: any;
}

export const CreateCompanyContainer = observer(({ context }: IProps) => {
    return (
        <div className="flex flex-col ">
            <CreateCompanyProvider>
                <HeaderCreateCompany />
                <ContentCreateCompany />
                <FooterCreateCompany context={context} />
            </CreateCompanyProvider>
        </div>
    )
})