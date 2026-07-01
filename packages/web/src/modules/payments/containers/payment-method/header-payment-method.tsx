import { GroupCodeKey, PermissionShortKey, checkPermission } from "core-common";
import { PaymentMethodContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "web-components";
interface IProps {
    context: any
}

export const HearderPaymentMethod = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation("payments", { keyPrefix: "payment_method" });
    const { setCreate } = useContext(props.context) as PaymentMethodContextType;
    return (
        <div className="flex justify-between items-center border-b border-gray-100 px-3 py-3 w-full">
            <span className="font-medium text-llg">{t("header")}</span>
            {checkPermission(GroupCodeKey.payment_method)?.find(x => x === PermissionShortKey.add) &&
                <ButtonBase iconLeft="add-outline" template="ActionBlueOutline" size="xs" label={t("add")!} onClick={() => { setCreate(true) }} />
            }

        </div>
    )


})