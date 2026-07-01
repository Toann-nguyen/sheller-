import { CURRENCY_MONEY } from "core-assets";
import { PrintBarcodeProductsContext, PrintBarcodeProductsContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext, useRef } from "react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { CheckBox } from "web-components";

export const SettingTemplate = observer(() => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'print_barcode_product' });
    const { dataPrint } = useContext(PrintBarcodeProductsContext) as PrintBarcodeProductsContextType;
    const componentRef = useRef<any>();


    return (
        <div className="flex-[2] flex flex-col px-3 py-4">
            <span className="text-llg font-medium mb-[11px]">{t("establish_print_tem")}</span>
            <div className="w-full flex flex-row mb-6">
                <div className="flex-1">
                    <CheckBox primary label={t("product_name") || ''}
                        size="xs"
                        onChange={() => dataPrint!.is_name = !dataPrint?.is_name}
                        checked={dataPrint?.is_name}
                    />
                    <CheckBox primary label={t("barcode") || ''}
                        size="xs"
                        onChange={() => dataPrint!.is_barcode = !dataPrint?.is_barcode}
                        checked={dataPrint?.is_barcode}
                    />
                    <CheckBox primary label={t("price") || ''}
                        size="xs"
                        onChange={() => dataPrint!.is_price = !dataPrint?.is_price}
                        checked={dataPrint?.is_price}
                    />
                    <CheckBox primary label={t("width") || ''}
                        size="xs"
                        onChange={() => dataPrint!.is_show_type = !dataPrint?.is_show_type}
                        checked={dataPrint?.is_show_type}
                    />
                </div>
                <div className="flex-[2] flex flex-col items-center">
                    <div className="border border-dashed border-gray-400 w-[320px] h-[184px] space-y-2 flex flex-col items-center justify-center">
                        {dataPrint!.is_name && <span className="text-llg font-medium">{t("product")} 1</span>}
                        < Barcode value="8934822361211" displayValue={false} height={68} width={dataPrint.is_show_type ? 2 : 1} margin={0} />
                        {dataPrint?.is_barcode &&
                            <span className="text-lmd text-gray-900">{8934822361211}</span>
                        }
                        {dataPrint!.is_price && <span className="text-llg font-medium">10.000.000 {CURRENCY_MONEY.VND}</span>}
                    </div>
                </div>
            </div>
            <div className="w-full flex flex-col space-y-[19px]">
                <span className="text-lmd text-black">{t("note")}:</span>
                <div className="flex flex-col w-full space-y-1.5">
                    <li className="text-md">{t("indicating_user_print1")}</li>
                    <li className="text-md">{t("indicating_user_print2")}</li>
                </div>
            </div>
        </div>
    )
})