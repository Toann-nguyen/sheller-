import { useAllocationRFIDContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ItemAllocationRFIDAddProduct } from "src/modules/warehouse/components/rfid/allocation-rfid/item-rfid-step-add-product";

export const AllocationListTagRFIDStep1 = observer(() => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "allocation" });
    const { data } = useAllocationRFIDContext();
    return <div className="w-full border-t flex flex-col">
        <div className="w-full flex flex-row items-center h-9 font-medium bg-gray-50">
            <span className="w-[25%] flex-none px-3">{t('tag_id')} ({data.dataTags.length})</span>
            <span className="w-[35%] flex-none">{t('product')}</span>
            <span className="w-[15%] flex-none flex flex-row justify-center px-3">{t('unit')}</span>
            <span className="w-[15%] flex flex-row justify-center px-3">{t('barcode')}</span>
            <span className="w-[15%] px-3">{t('allocated')}</span>

        </div>
        <div className="min-h-[300px] max-h-[500px] overflow-y-auto">
            {data.dataTags?.map((item, index) =>
                <ItemAllocationRFIDAddProduct key={index} item={item} />
            )}
        </div>
    </div>
});