import { GroupCodeKey, PermissionShortKey, checkPermission } from "core-common";
import { AccountTypeContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "web-components";
interface IProps {
    context: any
}

export const HeaderAccountType = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation("payments", { keyPrefix: "payment_method" });
    const { setCreate } = useContext(props.context) as AccountTypeContextType;
    return (
        <div className="flex justify-between items-center border-b border-gray-100 px-3 py-3 w-full">
            <span className="font-medium text-llg">{t("account_type")}</span>
            {checkPermission(GroupCodeKey.moneyaccount_type)?.find(x => x === PermissionShortKey.add) &&
                <ButtonBase iconLeft="add-outline" template="ActionBlueOutline" size="xs" label={t("add_account")!} onClick={() => { setCreate(true) }} />
            }
        </div>
    )
})