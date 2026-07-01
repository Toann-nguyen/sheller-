import { useAllocationRFIDContext } from "core-modules";
import { TagRFIDWithProduct } from "core/src/based/servers/params/allocation-rfid.param";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
interface IProp {
    item: TagRFIDWithProduct;
}
export const ItemAllocationRFIDStep1 = observer(({ item }: IProp) => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "allocation" });
    const { data } = useAllocationRFIDContext();
    return <div className="w-full h-9 items-center flex flex-row group">
        <span className="w-[25%] flex-none px-3">{item.tag_id}</span>
        <div className="w-[35%] flex flex-none">
            <span className=" text-black">{item.product?.name}</span>
        </div>
        <div className="w-[15%] flex flex-row items-center justify-center flex-none space-x-1 ">
            <span>{item.counting_unit_name}</span>
        </div>
        <div className="w-[15%] flex-none flex flex-row justify-center px-3">
            {item.product?.barcode || "-"}
        </div>
        <div className="w-[15%] flex-none px-3 justify-between flex flex-row">
            <div>
            </div>
        </div>

    </div>
});