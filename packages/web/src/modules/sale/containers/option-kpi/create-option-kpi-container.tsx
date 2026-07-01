import { observer } from "mobx-react";
import { CriteriaCreateOptionKPI } from "./create-option-kpi/criteria-create-option-kpi";
import { FooterOptionKPI } from "./create-option-kpi/footer-create-option-kpi";
import { InfoCreateOptionKPI } from "./create-option-kpi/infor-create-option-kpi";
interface IProps {
    context?: any;
}
export const CreateOptionKPIContainer = observer(({ context }: IProps) => {
    return <div className="p-3">
        <InfoCreateOptionKPI />
        <CriteriaCreateOptionKPI />
        <FooterOptionKPI context={context} />
    </div>
});