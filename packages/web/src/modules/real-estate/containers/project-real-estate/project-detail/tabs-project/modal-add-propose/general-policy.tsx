import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { IconBase, RadioGroup2 } from "web-components"
import { ListCommonPolicies } from "./list-comon-policies"

interface Props {
    siblingId: number
}

export const GeneralPolicy = ({ siblingId }: Props) => {
    const { t } = useTranslation("real_estate", { keyPrefix: "detail" });

    const raidoDemoData = [
        {
            value: "1",
            label: t("payment_at_the_end_of_the_mining_period")
        },
        {
            value: "2",
            label: t("payment_immediately_after_the_customer_signs_the_contract")
        },
        {
            value: "3",
            label: t("other")
        }
    ]

    return (
        <div className="w-full flex flex-col gap-2">
            <ListCommonPolicies />
            {
                siblingId == 2 &&
                <div className="flex flex-col w-full items-start px-3 gap-4">
                    <button className="text-lmd flex items-center gap-1">
                        <IconBase size={16} icon="add-outline" color={Colors.blue[400]} />
                        <span className="text-blue-400 text-lmd">{t("add")}</span>
                    </button>
                    <div className="w-full flex flex-row gap-2  text-gray-900 items-center">
                        <span className="font-medium text-lmd">{t("payment_of_service_fee")}:</span>
                        <RadioGroup2
                            data={raidoDemoData}
                            value={1}
                            size="medium"
                            onChange={value => console.log(value)}
                        />
                    </div>
                </div>
            }
        </div>
    )
}
