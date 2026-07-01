import { TypeOptionKPI } from "core-model";
import { ListOptionKPIsContextType, useCreateOptionKPIContext } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, Toast } from "web-components";
interface IProps {
    context?: any;
}
export const FooterOptionKPI = observer(({ context }: IProps) => {
    const [t] = useTranslation("kpi", { keyPrefix: "option_kpi" });
    const { setCreate, itemUpdate, onRefresh } = useContext(context) as ListOptionKPIsContextType;
    let { onCreate, onClear, data } = useCreateOptionKPIContext();
    const validate = () => {
        if (!data.name) {
            Toast(t("please_enter_name"), "error");
            return false;
        }

        if (data.criterias.length === 0) {
            Toast(t("please_add_criteria"), "error");
            return false;
        }

        let checkProportion = data.criterias.some(x => x.proportion === 0);
        if (checkProportion) {
            Toast(t("min_rate_error"), "error");
            return false;
        }

        let sumRate = data.criterias.reduce((a, b) => a + b.proportion!, 0);
        if (sumRate > 100) {
            Toast(t("rate_error"), "error");
            return false;
        }

        if (sumRate < 100) {
            Toast(t("total_rate_error"), "error");
            return false;
        }
        if (data.type === TypeOptionKPI.PERSONAL) {
            let checkLevel = data.criterias.some(x => x.criteria_levels.some(y => y.target_mark === 0));
            if (checkLevel) {
                Toast(t("please_enter_target"), "error");
                return false;
            }
        }
        if (data.type === TypeOptionKPI.GROUP) {
            let checkTarget = data.criterias.some(x => x.target_mark === 0);
            if (checkTarget) {
                Toast(t("please_enter_target_in_group"), "error");
                return false;
            }
        }

        return true;
    }
    const onSubmit = async () => {
        data.isCheckValidate = true;
        if (!validate()) return;
        data.isCheckValidate = false;
        showLoading();
        let res = await onCreate();
        hideLoading();
        if (res.status) {
            setCreate(false);
            onRefresh();
        } else {
            Toast(res.message!, "error")
        }

    }

    return <div className="flex flex-row items-center border-y justify-end h-12 flex-none space-x-2">
        <ButtonBase label={t("cancel")!}
            template="ActionBgNone"
            onClick={() => {
                setCreate(false)
                onClear()
            }}
            size="xs"
        />
        <ButtonBase iconLeft={itemUpdate ? "save-outline" : "add-outline"} label={itemUpdate ? t("update")! : t("add_new")!}
            onClick={onSubmit}
            template="ActionBlueOutline"
            size="xs"
        />
    </div>
})