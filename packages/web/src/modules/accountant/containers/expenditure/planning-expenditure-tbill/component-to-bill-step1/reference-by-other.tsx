import { useCreateExpenditureBillsContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

export const ReferenceByOther = observer(() => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "expenditure_bill" });
    const { data } = useCreateExpenditureBillsContext()

    return (
        <div className="flex flex-row w-full p-3 bg-gray-50 space-y-2 justify-between">
            {t("emty_reference")}
            <button
                onClick={() => {
                    data.referenceSubjectTypeToBIll = undefined
                    data.orderSelect = undefined
                }
                }
            >
                <IconBase icon="close-outline" size={16} />
            </button>
        </div >
    )
})