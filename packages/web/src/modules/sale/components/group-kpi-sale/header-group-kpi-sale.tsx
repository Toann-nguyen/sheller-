import { GroupKPISalesContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "web-components";
interface IProps {
    context?: any;
}
export const HeaderGroupKPISale = observer(({ context }: IProps) => {
    const [t] = useTranslation("kpi", { keyPrefix: "group_sale" });
    const { setCreate, isCreate } = useContext(context) as GroupKPISalesContextType;
    return <div className="flex flex-row items-center justify-between h-12 flex-none px-3">
        <div className="flex flex-row items-center">
            <div className="text-llg font-medium text-gray-900">{t("title")}</div>
        </div>
        <ButtonBase iconLeft="add-outline" label={t("add_group")!}
            onClick={() => { setCreate(true) }}
            template="ActionBlueOutline"
            size="xs"
        />
    </div>
})