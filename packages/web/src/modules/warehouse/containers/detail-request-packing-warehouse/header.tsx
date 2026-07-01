import { useDetailRequestPackingsgWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "web-components";

export const Header = observer(() => {
    const [t] = useTranslation('packing_requirements');
    const { detail } = useDetailRequestPackingsgWarehousesContext()
    return <div className=" w-full px-3 items-center border-dashed border-b-2 relative">
        <div className="w-full h-12 flex flex-row justify-between items-center border-b relative">
            <span className="font-medium text-lg">{t("detail_title")} {detail.code}</span>
            <div className="flex flex-row items-center space-x-2">
                <ButtonBase
                    size="xs"
                    iconLeft={"printer-outline"}
                    label={t("print_bill_packing")!}
                    template='ActionBlueNoBorder'
                />
            </div>
        </div>
        <div className="w-1/2 h-[92px] flex flex-row justify-between items-center">
            <div className="w-[165px] h-[78px] flex flex-col flex-none">
                <Barcode value={detail.code!} width={1} height={44} displayValue={true} marginLeft={0} fontSize={14} />
            </div>
            <div className="flex flex-col justify-center items-center space-y-1">
                <span className='text-[20px] font-[600] text-black uppercase'>{t('header_title')}</span>
            </div>
        </div>
    </div>

})