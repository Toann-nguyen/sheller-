import { useTranslation } from "react-i18next";
import { CheckBox, ImageView } from "web-components";

export const ItemIndustryVendor = ({ item, index }) => {
    const [t, i18n, ready] = useTranslation("vendor", { keyPrefix: "detail" });

    return (
        <div key={index} className="min-h-[99px] items-start flex gap-3 p-2 pr-4 border-b border-gray-100 ">
            <CheckBox />
            <ImageView id={3} src={'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTxmj4aqpH-SNlTP_RSvTHdM3QsNkVJguMXdmYjw85AENw33_ziSauBzDXDOFnfsMvErfR2pC8B69jOXOtFEPGopv4Ya-iYU0fHpMLbOn2CEtn8p6EG39GXZazJLbO7IAlH5IIuerIwCZA&usqp=CAc'} className="w-[72px] h-[40px] object-cover" />
            <div className="flex flex-col flex-none w-[350px]">
                <span className="text-lmd text-gray-900 font-medium pb-1">HP Pavillion 15-eh2560nd Laptop - HP Store Nederland</span>
                <span className="text-lxs text-gray-700">{t('manufacture')}: LG Electronics</span>
                <span className="text-lxs text-gray-700">{t('origin')}: Hàn Quốc</span>
            </div>
            <div className="flex flex-col justify-start items-start gap-1 flex-none w-[270px]">
                <span className="text-lxs text-gray-400">{t('provide')}:</span>
                <div className="flex flex-col gap-[2px]">
                    <div className="flex items-center ">
                        <ImageView id={3} src={'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTxmj4aqpH-SNlTP_RSvTHdM3QsNkVJguMXdmYjw85AENw33_ziSauBzDXDOFnfsMvErfR2pC8B69jOXOtFEPGopv4Ya-iYU0fHpMLbOn2CEtn8p6EG39GXZazJLbO7IAlH5IIuerIwCZA&usqp=CAc'} className="w-[30px] h-[10px] object-cover" />
                        <span className="text-lxs text-gray-700">Công ty TNHH Phân phối DGWORLD</span>
                    </div>
                    <div className="flex items-center">
                        <ImageView id={3} src={'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTxmj4aqpH-SNlTP_RSvTHdM3QsNkVJguMXdmYjw85AENw33_ziSauBzDXDOFnfsMvErfR2pC8B69jOXOtFEPGopv4Ya-iYU0fHpMLbOn2CEtn8p6EG39GXZazJLbO7IAlH5IIuerIwCZA&usqp=CAc'} className="w-[30px] h-[10px] object-cover" />
                        <span className="text-lxs text-gray-700">Công ty TNHH Phân phối DGWORLD</span>
                    </div>
                    <div className="flex items-center">
                        <ImageView id={3} src={'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTxmj4aqpH-SNlTP_RSvTHdM3QsNkVJguMXdmYjw85AENw33_ziSauBzDXDOFnfsMvErfR2pC8B69jOXOtFEPGopv4Ya-iYU0fHpMLbOn2CEtn8p6EG39GXZazJLbO7IAlH5IIuerIwCZA&usqp=CAc'} className="w-[30px] h-[10px] object-cover" />
                        <span className="text-lxs text-gray-700">Công ty TNHH Phân phối DGWORLD</span>
                    </div>
                </div>
                <button className="text-blue-400 text-lxs">+{3} {" "}
                    {t('other_supplier')}
                </button>
            </div>
            <div className="flex flex-col w-full">
                <span className="text-lxs text-gray-400">{t('inventory')}:</span>
                <div className="flex flex-col items-end gap-[2px]">
                    <span className="text-lxs text-gray-700 font-medium">100 chiếc</span>
                    <span className="text-lxs text-gray-700">5 thùng</span>
                </div>
            </div>
        </div>
    )
}