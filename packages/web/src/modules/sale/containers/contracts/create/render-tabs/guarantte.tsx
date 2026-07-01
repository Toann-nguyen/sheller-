import { IS_GAURENTEE, IS_MAINTAINCE } from "core-model";
import { useCreateContractssContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { CheckBox, InputCKediter, RadioGroup } from "web-components";


export const GuarantteTab = observer(() => {
    const { data } = useCreateContractssContext()
    const [t, i18n, ready] = useTranslation('contracts');

    const dataChoseGaurentee = [
        {
            value: IS_GAURENTEE.YES,
            label: t("yes")
        },
        {
            value: IS_GAURENTEE.NO,
            label: t("no")
        }
    ]
    const dataChoseMaintainace = [
        {
            value: IS_MAINTAINCE.YES,
            label: t("yes")
        },
        {
            value: IS_MAINTAINCE.NO,
            label: t("no")
        }
    ]

    return (
        <div className="w-full flex flex-col py-4 px-3 space-y-2.5">
            <div className="flex flex-col space-y-2">
                <div className="flex flex-row">
                    <span className="font-medium">{t('guarantee_action')}:</span>
                    <RadioGroup
                        primary
                        value={data.is_guarantee}
                        onChange={(values) => data.is_guarantee = values}
                        data={dataChoseGaurentee}
                    />
                </div>
                {data.is_guarantee == IS_GAURENTEE.YES && <>
                    <div className="flex flex-row space-x-2">
                        <span className="mr-2">{t("gaurantee_policy")}:</span>
                        <input
                            value={data.month_gaurantee || ""}
                            className="outline-none w-10 font-medium border-b focus: focus:border-blue-300 border-gray-100 text-right"
                            onChange={(e) => {
                                data.month_gaurantee = isNaN((e.target.value) as any) ? "0" : e.target.value
                            }}
                        />
                        <span>{t("month_unit")}</span>
                    </div>

                    <CheckBox
                        size="xs"
                        primary
                        checked={data.is_active_write_gaurantee}
                        label={t("gaurantee_policy") || ""}
                        onChange={() => data.is_active_write_gaurantee = !data.is_active_write_gaurantee}
                    />
                    {data.is_active_write_gaurantee && <div className="w-full h-[300px]">
                        <InputCKediter value={data.gaurantee_policy} onChange={(value) => data.gaurantee_policy = value} />
                    </div>}
                </>}
            </div>
            <div className="flex flex-col space-y-2">
                <div className="flex flex-row">
                    <span className="font-medium">{t('maintaince')}:</span>
                    <RadioGroup
                        primary
                        value={data.is_maintainace}
                        onChange={(values) => data.is_maintainace = values}
                        data={dataChoseMaintainace}
                    />
                </div>
                {data.is_maintainace == IS_MAINTAINCE.YES && <>
                    <div className="flex flex-row space-x-2">
                        <span className="mr-2">{t("maintaince_policy")}:</span>
                        <input
                            value={data.month_maintaince || ""}
                            className="outline-none w-10 font-medium border-b focus: focus:border-blue-300 border-gray-100 text-right"
                            onChange={(e) => {
                                data.month_maintaince = isNaN((e.target.value) as any) ? "0" : e.target.value
                            }}
                        />
                        <span>{t("month_unit")}</span>
                    </div>
                    <CheckBox
                        primary
                        size="xs"
                        checked={data.is_active_write_maintain}
                        label={t("maintaince_policy") || ""}
                        onChange={() => data.is_active_write_maintain = !data.is_active_write_maintain}
                    />
                    {data.is_active_write_maintain && <div className="w-full h-[300px]">
                        <InputCKediter value={data.maintaince_policy} onChange={(value) => data.maintaince_policy = value} />
                    </div>}
                </>}
            </div>
        </div>
    )
})