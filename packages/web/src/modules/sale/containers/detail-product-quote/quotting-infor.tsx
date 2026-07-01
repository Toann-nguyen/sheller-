import { useProductQuoteDetailsContext } from "core-modules";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

export const QuottingInfor = () => {
    const item = useProductQuoteDetailsContext()
    const [t, i18n, ready] = useTranslation("product_price_quote", { keyPrefix: "create" });
    return (
        <div className='flex-1 flex flex-col w-full space-y-3 border p-3 border-gray-100'>
            <div className='flex flex-row space-x-2 items-center'>
                <IconBase icon='profile-outline' size={16} />
                <span className='font-medium text-lg'>{t("quotation_information")}</span>
            </div>
            <div className='flex flex-col space-y-1'>
                <div className="flex flex-row flex-1 text-md font-normal">
                    <span className="w-[200px]"> {t("creation_date")}</span>
                    <span>{moment(item.created_at).format("DD/MM/YYYY")}</span>
                </div>
                <div className="flex flex-row flex-1 text-md font-normal">
                    <span className="w-[200px]"> {t("creator")}</span>
                    <span>{item.created_by_name}</span>
                </div>
                {/* <div className="flex flex-row flex-1 text-md font-normal">
                    <span className="w-[200px]"> {t("approver")}</span>
                    <span>{}</span>
                </div> */}
                <div className="flex flex-row flex-1 text-md font-normal">
                    <span className="w-[200px]"> {t("quotation_date")}</span>
                    <span>{moment(item.start_date).format("DD/MM/YYYY")}</span>
                </div>
                <div className="flex flex-row flex-1 text-md font-normal">
                    <span className="w-[200px]"> {t("value_to")}</span>
                    <span>{moment(item.end_date).format("DD/MM/YYYY")}</span>
                </div>
            </div>
        </div>
    )
}
