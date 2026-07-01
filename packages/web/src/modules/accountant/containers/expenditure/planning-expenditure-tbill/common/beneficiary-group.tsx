import { BENEFICIARY_GROUP_TYPE } from "core-model";
import { useCreatePlanningExpenditureBillsContext } from "core-modules";
import { RecieverInformation } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { RadioGroup } from "web-components";
import { DropdownSelectIndividual } from "./dropdown-select-individual";
import { DropdownSelectOrganization } from "./dropdown-select-organization";

export const BeneficiaryGroups = observer(() => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "expenditure_bill" });
    const { data } = useCreatePlanningExpenditureBillsContext()
    const groups = [
        {
            value: BENEFICIARY_GROUP_TYPE.INDIVIDUAL,
            label: t("individual")
        },
        {
            value: BENEFICIARY_GROUP_TYPE.ORGANIZATION,
            label: t("organization_business")
        }
    ]

    const onMappingReceiver = (item) => {
        item.reason_for_payment = data.receiverInformation.reason_for_payment
        data.receiverInformation = item
    }

    return (
        <div className="flex flex-col space-y-2 relative">
            <span className="text-llg font-medium">
                {t("beneficiary")}
            </span>
            <div className="flex flex-col gap-2 pl-4">
                <div className="flex flex-row items-center">
                    <span className="flex-none">{t("beneficiary_group")}:</span>
                    <RadioGroup
                        size="xs"
                        primary
                        value={data.receiverInformation.subject_group}
                        data={groups}
                        onChange={(value) => {
                            let resaon = data.receiverInformation.reason_for_payment
                            data.receiverInformation = new RecieverInformation()
                            data.receiverInformation.subject_group = value
                            data.receiverInformation.reason_for_payment = resaon
                        }}
                    />
                </div>
                <div className="w-full flex-flex-col">
                    {
                        data.receiverInformation.subject_group == BENEFICIARY_GROUP_TYPE.INDIVIDUAL &&
                        <DropdownSelectIndividual
                            value={data.receiverInformation}
                            onSelect={(value) => { onMappingReceiver(value) }}
                        />
                    }
                    {
                        data.receiverInformation.subject_group == BENEFICIARY_GROUP_TYPE.ORGANIZATION &&
                        <DropdownSelectOrganization
                            value={data.receiverInformation}
                            onSelect={(value) => { onMappingReceiver(value) }}
                        />
                    }
                </div>
            </div>
        </div>
    )
})
