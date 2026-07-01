import classNames from "classnames";
import { useCreateTrasferContext, useWarehosuePrintBillContext } from "core-modules";
import { ITranderProduct } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
interface IProps {
    item: ITranderProduct
    index : number
}
export const ItemProduct = observer(({ item, index }: IProps)=> {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const { data } = useCreateTrasferContext();
    const { dataPrint } = useWarehosuePrintBillContext();
    return <div key={index} className={classNames("w-full h-full break-inside-avoid flex flex-row justify-between border-[1px] border-t-[0px] border-gray-400",
        { 'border-r-[0px]': !dataPrint.is_money }
    )}>
        <div className="w-8 py-[6px] flex justify-center border-r border-gray-400">
            <span className="text-lxs text-black">{index + 1}</span>
        </div>
        <div className="w-1/2 py-[6px] flex flex-col justify-center items-start px-[6px] border-r border-gray-400">
            <span className="text-lxs text-black">{item?.name}</span>
            <span className="text-lsm">SKU: {item?.sku}</span>
            <span className="text-lsm">Barcode: {item?.barcode}</span>
        </div>

        <div className="flex-[3] flex flex-col">
            {item.expected_qty.map((unit, index) => (
                <div className={classNames("flex flex-row w-full h-full",
                    { "border-b border-gray-400": index !== item.expected_qty.length - 1 }
                )}>
                    <div className="flex-1 py-[6px] flex justify-center items-center border-r border-gray-400">
                        <span className="text-lxs text-black">{unit.qty}</span>
                    </div>
                    <div className="flex-1 py-[6px] flex justify-center items-center">
                        <span className="text-lxs text-black px-1">{unit.counting_unit_name}</span>
                    </div>

                </div>
            ))}
        </div>

    </div>

})