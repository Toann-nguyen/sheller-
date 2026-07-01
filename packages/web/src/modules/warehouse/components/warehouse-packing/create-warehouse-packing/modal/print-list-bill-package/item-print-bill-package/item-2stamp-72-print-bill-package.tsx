import classNames from "classnames";
import { PackingPackageModel } from "core-server";
import { observer } from "mobx-react";
import Barcode from "react-barcode";
interface IProps {
    item?: PackingPackageModel;
    index: number
}
export const Item2stamp72PrintBillPackage = observer(({ item, index }: IProps) => {

    return (
        <div className={classNames("w-full h-full flex-none bg-white", { "pl-2.5": index % 2 == 0 }, { "pr-2.5": index % 2 !== 0 })}>
            <div className="p-1.5 w-full h-full border border-gray-700 rounded-sm bg-white flex flex-col  justify-center items-center ">
                <Barcode format="CODE128" value={item?.code!} width={0.9} displayValue={true} fontSize={12} height={33} margin={0} marginLeft={14} marginRight={14} background="transparent" />
            </div>
        </div>
    )

})