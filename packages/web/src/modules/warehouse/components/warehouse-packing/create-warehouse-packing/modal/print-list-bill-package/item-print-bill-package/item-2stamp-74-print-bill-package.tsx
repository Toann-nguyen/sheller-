import { PackingPackageModel } from "core-server";
import { observer } from "mobx-react";
import Barcode from "react-barcode";

interface IProps {
    item?: PackingPackageModel;
}
export const Item2stamp74PrintBillPackage = observer(({ item, }: IProps) => {
    return (
        <div className=" border border-gray-700 rounded-sm bg-white flex flex-col  justify-center items-center p-1">
            <Barcode format="CODE128" value={item?.code!} width={0.9} displayValue={true} fontSize={12} height={33} margin={0} marginLeft={10} marginRight={10} background="transparent" />
        </div>
    )
})