import { PrintBarcodeProductsContext, PrintBarcodeProductsContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { DropdownSelectCustomersType } from "./dropdown-select-customers-type";
import { DropdownSelectWarehouse } from "./dropdown-select-warehouse";

export const PrintBarcodeHeader = observer(() => {
    const [t] = useTranslation('product', { keyPrefix: 'print_barcode_product' });
    const [isOpenWarehouse, setOpenWarehouse] = useState<boolean>(false);
    const { dataPrint } = useContext(PrintBarcodeProductsContext) as PrintBarcodeProductsContextType;

    const changeCustomerType = (value) => {
        dataPrint.price_apply = value;

        dataPrint?.products?.map(itemProduct => {
            let itemPrice = itemProduct?.product?.price_settings?.find(x => x.customer_group_id === value?.id);
            itemProduct.price = itemPrice?.price;
        })
    }

    return (
        <div className="w-full">
            <div className='w-full flex px-3 py-4 border-b flex-none border-gray-100'>
                <span className='text-llg text-black font-medium'>{t('header')}</span>
            </div>

            <div className="w-full flex flex-col space-y-[6px] p-3">
                <div className="flex flex-row space-x-2">
                    <div className="w-[100px] flex justify-end">
                        <span className="text-md text-black">{t('price_apply')}:</span>
                    </div>
                    <div className="w-[370px] flex flex-col">
                        <DropdownSelectCustomersType
                            label={t('price_apply_label') || ''}
                            onSelect={(value) => changeCustomerType(value)}
                            item={dataPrint?.price_apply}
                        />
                    </div>
                </div>
                <div className="flex flex-row space-x-2">
                    <div className="w-[100px] flex justify-end">
                        <span className="text-md text-black">{t('warehouse')}:</span>
                    </div>
                    <div className="w-[370px] flex flex-col">
                        <DropdownSelectWarehouse
                            label={t("warehouse_label") || ""}
                            value={dataPrint.owarehouse}
                            onSelect={value => {
                                dataPrint.owarehouse = value
                            }
                            }
                        />
                    </div>
                </div>
            </div>
        </div >
    );
})