import { useCreatePackingWarehousesContext, useCreatePrintListBillPackageModalContext } from "core-modules";
import { PackingPackageModel } from "core-server";
import { observer } from "mobx-react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
interface IProps {
    item?: PackingPackageModel;
}

export const ItemPrintSquareBillPackage = observer(({ item }: IProps) => {
    const { dataCreate } = useCreatePrintListBillPackageModalContext();
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'print_list_bill_package_modal' });
    const { data } = useCreatePackingWarehousesContext();
    let order = data.order_selected.find(x => x.id === item?.order_id);

    return (
        <div className='max-w-2/3 flex justify-center  rounded-sm' >
            <div className='w-[250px] h-[200px] aspect-square bg-white p-2 rounded-sm'>
                <div className=' w-full h-[184px] aspect-square border border-gray-700 rounded-sm'>
                    <div className=' h-14 justify-center items-center flex border-dashed border-b  border-gray-900'>
                        <Barcode value={item?.code!} width={0.9} displayValue={true} height={32} margin={0} marginLeft={14} marginRight={14} background="transparent" fontSize={10} />
                    </div>
                    <div className=' w-full h-[101px]  px-2 py-1 text-lsm '>
                        <div className='flex justify-betbeen w-full'><span className='w-1/2'> {t("receiver")}</span> </div>
                        <span className='font-bold block'>{order?.buyer_name}</span>
                        <span className='block'>{order?.buyer_address}</span>
                        <span className='block'>{t("sdt")} {order?.buyer_phone_number}</span>
                    </div>

                    <div className="flex justify-between px-1 py-1 text-lsm border-dashed border-t border-gray-900">
                        <span className="font-medium" >{t("code_order")}:<span className="font-bold"> {item?.code?.split("KH")} </span> </span>
                        {dataCreate.display_mass &&
                            <span>{item?.config?.weight ? Math.floor(parseFloat(item?.config?.weight as string)) : 0}g</span>}
                    </div>
                </div>
            </div>
        </div>
    )
})