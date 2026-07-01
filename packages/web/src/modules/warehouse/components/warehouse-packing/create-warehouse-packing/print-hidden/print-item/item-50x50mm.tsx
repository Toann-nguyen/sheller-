import classNames from "classnames";
import { useCreatePackingWarehousesContext, useCreatePrintListBillPackageModalContext } from "core-modules";
import { PackingPackageModel } from "core-server";
import { observer } from "mobx-react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
interface IProps {
    item?: PackingPackageModel;
}

export const Item50x50mm = observer(({ item }: IProps) => {
    const { dataCreate } = useCreatePrintListBillPackageModalContext();
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'print_list_bill_package_modal' });
    const { data } = useCreatePackingWarehousesContext();
    let order = data.order_selected.find(x => x.id === item?.order_id);

    return (
        <div className='h-full w-full  flex justify-center  bg-white rounded-sm p-1 aspect-[50/50] ' >
            <div className=' w-full border border-gray-700 rounded-sm'>
                <div className='h-[30%] justify-center items-center flex border-dashed border-b  border-gray-900 p-4 '>
                    <Barcode value={item?.code!} width={0.9} displayValue={true} height={32} margin={0} marginLeft={14} marginRight={14} background="transparent" fontSize={10} />
                </div>
                <div className={classNames('h-[55%] w-full  text-lsm p-1',)} >
                    <div className='flex justify-betbeen w-full'>
                        <span className='w-1/2'> {t("receiver")}</span>
                    </div>
                    <span className='font-bold block'>{order?.buyer_name}</span>
                    <span className='block'>{order?.buyer_address}</span>
                    <span className='block'>{t("sdt")} {order?.buyer_phone_number}</span>
                </div>

                <div className="h-[15%] flex items-center justify-between px-1  text-lsm border-dashed border-t border-gray-900">
                    <div className="flex flex-row flex-wrap h-full items-center">
                        <span className="font-medium flex-none" >{t("code_order")}: </span>
                        <span className="font-bold "> {order?.code} </span>
                    </div>
                    {dataCreate.display_mass &&
                        <span>{Math.round(parseFloat(item?.config?.weight as string) || 0)}g</span>
                    }
                </div>
            </div>
        </div>
    )
})