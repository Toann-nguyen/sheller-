import { useTranslation } from "react-i18next";
import { CheckBox, InputEditing } from "web-components";
import { DropdownSelectRoom } from "./common/dropdwon-select-room";

interface Props {
    siblingId: number
}

export const ListException = ({ siblingId }: Props) => {
    const { t } = useTranslation("real_estate", { keyPrefix: "detail" });
    return (
        <div className="w-full py-2 px-2.5">
            <div className="flex flex-row gap-2  items-center">
                <CheckBox
                    primary
                    size="xs"
                    label={t("special_pricing_policy_applies")}
                    onChange={() => {
                    }}
                />
                <div className="text-lmd">
                    <DropdownSelectRoom />
                </div>
                <div className="flex flex-row items-center gap-1">
                    <span className="flex-none min-w-[60px] text-end">{t("propose_price")}:</span>
                    <InputEditing
                        value=""
                        onChange={value => { }}
                        className="w-[100px] text-left p-0"
                    />
                </div>
            </div>
            <CheckBox
                primary
                size="xs"
                label={t("commission_exception")}
                onChange={() => {
                }}
            />
            <CheckBox
                primary
                size="xs"
                label={t("stop_mining")}
                onChange={() => {
                }}
            />
        </div>
    )
}
