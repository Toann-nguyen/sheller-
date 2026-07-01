import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { GroupKPISaleModel } from "core-model";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
interface IProps {
    group: GroupKPISaleModel;
}
export const ItemViewGroup = observer(({ group }: IProps) => {
    const [t] = useTranslation("kpi", { keyPrefix: "allocate" });
    return <div className="bg-blue-50 p-3 rounded flex flex-row justify-between">
        <div className="flex flex-col space-y-1">
            <span className="font-medium text-llg">{group.name}</span>
            <div className="flex flex-row items-center space-x-1">
                <IconBase icon="vali-outline" size={16} />
                <span>{t('leader')}: {String(group.leader) === "0" ? "---" : group.leader}</span>

            </div>
            <div className="flex flex-row items-center space-x-1">
                <IconBase icon="clock-outline" size={16} />
                <span>{t("created_at")}: {moment(group.created_at).format("DD/MM/YYYY")}</span>
            </div>
            {group.updated_at &&
                <div className="flex flex-row items-center space-x-1">
                    <IconBase icon="lastupdate-outline" size={16} />
                    <span>{t("last_updated_at")}: {moment(group.updated_at).format("HH:mm DD/MM/YYYY")}</span>
                </div>
            }
        </div>
        <div className="flex flex-col space-y-1">
            <span className="font-medium text-llg">{currencyFormat(group.revenue)} {CURRENCY_MONEY.VND}/{currencyFormat(group.target_mark)} {CURRENCY_MONEY.VND}</span>

        </div>
    </div>
});