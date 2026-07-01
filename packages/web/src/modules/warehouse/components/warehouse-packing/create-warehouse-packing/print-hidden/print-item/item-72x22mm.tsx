import { PackingPackageModel } from "core-server";
import { observer } from "mobx-react";
import Barcode from "react-barcode";
interface IProps {
    item?: PackingPackageModel;
    index: number
}
export const Item72x22mm = observer(({ item, index }: IProps) => {

    return (
        <div className=" flex flex-col break-inside-avoid items-center justify-center aspect-[36/21]">
            <Barcode format="CODE128" value={"KH1234567890"} width={0.9} displayValue={true} fontSize={10} height={33} margin={0} marginLeft={14} marginRight={14} background="transparent" />
        </div>
    )

})