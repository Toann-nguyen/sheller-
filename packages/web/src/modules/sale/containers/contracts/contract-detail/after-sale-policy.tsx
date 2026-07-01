import { useCreateContractssContext } from "core-modules";
import { HtmlEditor } from "devextreme-react";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const AfterSalePolicy = observer(() => {
    const { data } = useCreateContractssContext()
    const [t, i18n, ready] = useTranslation('contracts');
    return (
        <div className="w-full flex flex-col py-4 px-3 space-y-2.5">
            <div className="flex flex-col space-y-2">

                <div className="flex flex-row space-x-2">
                    <span className="mr-2">{t("gaurantee_policy")}:</span>
                    <input
                        onChange={() => { }}
                        disabled
                        value={((data.month_gaurantee))}
                        className="outline-none w-10 font-medium border-b focus: focus:border-blue-300 border-gray-100 text-right"
                    />
                    <span>{t("month_unit")}</span>
                </div>
                <div className="w-full h-[300px] border-y">
                    <HtmlEditor height={"100%"} readOnly defaultValue={data.gaurantee_policy || ""} />
                </div>
            </div>
            <div className="flex flex-col space-y-2">
                <div className="flex flex-row space-x-2">
                    <span className="mr-2">{t("maintaince_policy")}:</span>
                    <input
                        disabled
                        onChange={() => { }}
                        value={((data.month_maintaince))}
                        className="outline-none w-10 font-medium border-b focus: focus:border-blue-300 border-gray-100 text-right"
                    />
                    <span>{t("month_unit")}</span>
                </div>
                <div className="w-full h-[300px] border-y">
                    <HtmlEditor height={"100%"} readOnly defaultValue={data.maintaince_policy || ""} />
                </div>
            </div>
        </div>
    )
})