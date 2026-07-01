import { useCreatePlanningReceiptBillsContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
import { DropdownSelectUser } from "web-container";
import { PayerInformation } from "../common/payer-information";

export const ReferenceByInternalStaff = observer(() => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "receipt_bill" });
    const { data, onSelectRefenecSubject } = useCreatePlanningReceiptBillsContext()
    return (
        <div className="flex flex-col space-y-4 w-full">
            <div className="flex flex-row space-x-2 items-center">
                <span className="text-md flex-none">{t("staff")}:</span>
                <div className="w-full">
                    {!data.userSelect ?
                        <div className="flex flex-row w-full">
                            <div className="w-full">
                                <DropdownSelectUser
                                    isFirstSearch={true}
                                    onSelect={(value) => { onSelectRefenecSubject(value) }}
                                />
                            </div>
                            <button onClick={() => { data.referenceSubjectTypeToBIll = undefined }}>
                                <IconBase icon="close-outline" size={16} />
                            </button>
                        </div>
                        :
                        <div className="flex flex-row justify-between">
                            <span>{data.userSelect?.fullname}</span>
                            <button
                                onClick={() => { data.userSelect = undefined }}
                            >
                                <IconBase icon="close-outline" size={16} />
                            </button>
                        </div>
                    }
                </div>
            </div>
            {data.userSelect &&
                <PayerInformation
                    isClosable={true}
                    onClose={() => { data.referenceSubjectTypeToBIll = undefined }}
                    item={data.payerInformation} />
            }
        </div>
    )
})
