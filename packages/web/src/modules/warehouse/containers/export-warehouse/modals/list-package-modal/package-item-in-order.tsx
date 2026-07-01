import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { CheckBox } from "web-components";

export const PackageItemInOrder = () => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    return (
        <div className="flex flex-col w-full ">
            <div className="flex flex-row w-full bg-gray-100 px-3 py-2">
                <div className="w-10 flex-none">
                    <CheckBox />
                </div>
                <div className="flex flex-row w-full">
                    <div className="w-1/2 flex flex-col">
                        <span className="font-medium">#123123123</span>
                        <span className="text-xs text-gray-700">Ngày tạo: 09:47 15/03/2023</span>
                    </div>
                    <div className="w-1/2 flex flex-col">
                        <span className="font-medium">{t("receiver")}: Nguyễn Văn A</span>
                        <span className="text-xs text-gray-700">{t("address")}: 67A Trương Định, Hai Bà Trưng, Hà Nội</span>
                    </div>
                </div>
            </div>
            <div className="w-full flex flex-row border-b-[1px] items-center">
                <div className="w-10 flex-none" />
                <div className="w-full justify-between items-center flex pr-10">
                    <Barcode value={'123123123233'} fontSize={12} width={1} height={28} marginLeft={0} />
                    <button>
                        <span className="underline text-blue-400">{t("detail_package")}</span>
                    </button>
                </div>
            </div>
        </div>
    )
}