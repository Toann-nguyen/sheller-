import { useTranslation } from "react-i18next";
import { TemplatePrintPageType } from "../demo-preview-bill";

interface IProps {
    template: TemplatePrintPageType
}

export const PrintFooter = ({ template }: IProps) => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    return (
        <div className="w-full px-8 pt-4 pb-[36px] h-[90px] border-b flex flex-row justify-between items-center border-t border-gray-100 bg-white">
            <div className=" flex flex-row items-start space-x-3">
                <div className="w-[90px] h-[46px] border rounded-[2px] border-gray-200 flex justify-center items-center">
                    <span className={`${template.header1}`}>Logo công ty</span>
                </div>
                <div className={`flex-1 flex flex-col space-y-0.5 ${template.header1}`}>
                    <span className="font-medium  text-black">Công ty Cổ phần OWS Việt Nam</span>
                    <span className="">Tòa nhà Minori, số 67A Trương Định, phường Trương Định, quận Hai Bà Trưng, thành phốHà Nội</span>
                </div>
            </div>
            <div className={`w-1/4 flex flex-col items-end space-y-0.5 ${template.header1}`}>
                <span className="font-medium  text-black">{t('contact')}</span>
                <div className="flex flex-col">
                    <span className="">0123456789</span>
                    <span className="">www.ows.vn</span>
                </div>
            </div>
        </div>
    )
}