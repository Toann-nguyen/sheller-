import { AllocateKPIForSalesContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext, useRef } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "web-components";
import { ModalAssignMultiKPI } from "../../containers/allocate-kpi/modal-assign-multi-kpi/modal-assign-multi-kpi";
interface IProps {
    context?: any;
}
export const HeaderAllocateKPI = observer(({ context }: IProps) => {
    const [t] = useTranslation("kpi", { keyPrefix: "allocate" });
    const { dataSelect } = useContext(context) as AllocateKPIForSalesContextType;
    const assignRef = useRef<any>(null);
    return <div className="flex flex-row items-center justify-between h-12 flex-none px-3">
        <div className="flex flex-row items-center">
            <div className="text-llg font-medium text-gray-900">{t("title")}</div>
        </div>
        {dataSelect.length > 0 &&
            <ButtonBase iconLeft="KPI-outline" label={t("assign_kpi")!}
                onClick={() => { assignRef.current?.open() }}
                template="ActionBlueOutline"
                size="xs"
            />
        }
        <ModalAssignMultiKPI ref={assignRef} context={context} />
    </div>
})