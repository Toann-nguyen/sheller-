import classNames from "classnames";
import { useCreateTrasferContext, useWarehosuePrintBillContext } from "core-modules";
import { PackageModelExtend } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
interface IProps {
    item: PackageModelExtend
    index: number
}
export const ItemPackage = observer(({ item, index }: IProps) => {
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
            <span className="text-lxs text-black">{item?.code}</span>
            <span className="text-lsm">{t("order")} #{item?.order_info?.code}</span>
        </div>

        <div className="flex-[3] flex flex-col">
            <div className={classNames("flex flex-row w-full h-full border-b border-gray-400",
                 "border-b-[0px] border-gray-400" 
            )}>
                <div className="flex-1 py-[6px] flex justify-center items-center border-r border-gray-400">
                    <span className="text-lxs text-black px-2">{item.package_info?.material_name}, {item.package_info?.long} x {item.package_info?.width} x {item.package_info?.height} </span>
                </div>
                <div className="flex-1 py-[6px] flex justify-center items-center">
                    <span className="text-lxs text-black px-1">{item?.package_info?.weight ? item?.package_info?.weight : 0}</span>
                </div>

            </div>

        </div>

    </div>

})