import { IS_PROPOSE_PAYMENT } from "core-model"
import { useCreateContractssContext } from "core-modules"
import { ContractDocumentSetRequiredModel } from "core-server"
import { observer } from "mobx-react"
import { useRef } from "react"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { ButtonIcon, IconBase, InputEditing, RadioGroup } from "web-components"

export const SuggestPaymentTab = observer(() => {
    const { data } = useCreateContractssContext()
    const inpputRef = useRef<any>()
    const [t, i18n, ready] = useTranslation('contracts');

    const dataOption = [
        {
            value: IS_PROPOSE_PAYMENT.YES,
            label: t("yes")
        },
        {
            value: IS_PROPOSE_PAYMENT.NO,
            label: t("no")
        },
    ]

    return (
        <div className="w-full flex flex-col py-4 px-3">
            <div className="flex items-center flex-row space-x-2">
                <span className="font-medium">{t('proprose_instruct')}:</span>
                <RadioGroup
                    primary
                    value={data.is_propose_payment}
                    onChange={(values) => data.is_propose_payment = values}
                    data={dataOption}
                />
            </div>
            {data.is_propose_payment == IS_PROPOSE_PAYMENT.YES &&
                <>
                    <div className="flex flex-row">
                        <span className="mr-2">{t("befoce_cycle")}:</span>
                        <div className="w-10 mr-1">
                            <input
                                value={data.propose_payment_before}
                                className="outline-none w-full font-medium border-b focus: focus:border-blue-300 border-gray-100 text-right"
                                onChange={(e) => {
                                    data.propose_payment_before = isNaN(e.target.value as any) ? "0" : e.target.value
                                }}
                            />
                        </div>
                        <span>{t("day_unit")}</span>
                    </div>
                    <div className="flex flex-col mt-3 mb-1">
                        <span className="font-medium">{t("requried_document")}:</span>
                        {data.required_document_set?.length > 0 && data.required_document_set.map((item, index) =>
                            <div className="w-2/3 flex flex-row items-center" key={index}>
                                <InputEditing
                                    value={item.document_name}
                                    className="font-medium focus:border-b focus:border-blue-300"
                                    placeholder={t("document_name")!}
                                    onChange={(value) => {
                                        item.document_name = value!
                                    }}
                                />
                                <ButtonIcon
                                    size="xxs"
                                    icon="delete-outline"
                                    onClick={() => {
                                        data.required_document_set = data.required_document_set.filter(el => el !== item)
                                    }}
                                />
                            </div>
                        )}
                    </div>
                    <div className="flex flex-row">
                        <button
                            className="cursor-pointer"
                            onClick={() => {
                                data.required_document_set.push(new ContractDocumentSetRequiredModel())
                            }}
                        >
                            <IconBase
                                size={14}
                                color={Colors.blue[300]}
                                icon="add-outline"
                            />
                            <span className="underline text-blue-300">{t("add")}</span>
                        </button>
                    </div>
                </>
            }
        </div>
    )
})