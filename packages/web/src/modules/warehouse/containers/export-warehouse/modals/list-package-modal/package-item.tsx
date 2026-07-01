import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { CheckBox } from "web-components";

export const PackageItem = () => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    return (
        <div className="w-full flex flex-row border-b-[1px] px-3 justify-between">
            <div className="flex flex-row items-center">
                <div className="w-10 flex-none">
                    <CheckBox />
                </div>
                <Barcode value={'PTT202217100001'} width={1} height={28} fontSize={12} marginLeft={0} />
                <div className="flex items-start justify-center flex-col space-y-0.5">
                    <span className="text-lmd font-medium">{t("order")}: 123123223</span>
                    <span className="text-lxs">{t("receiver")}: Lê Tuấn Khải</span>
                    <span className="text-lxs">{t("address")}: 67A Trương Định, Hai Bà Trưng, Hà Nội</span>
                </div>
            </div>
            <div className="flex items-center justify-center underline text-blue-400 text-lxs">
                {t("detail_package")}
            </div>
        </div>
    )
}