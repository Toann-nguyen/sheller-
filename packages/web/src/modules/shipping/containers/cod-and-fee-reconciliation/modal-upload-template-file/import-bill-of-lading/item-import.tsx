import { useCreateControllingBillsContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
interface IProps {
    item: string;
    index: number;
}
export const ItemImport = observer(({ item, index }: IProps) => {
    const { data } = useCreateControllingBillsContext()
    const [isOpen, setOpen] = useState(false);
    return (
        <div className="flex flex-row py-1.5 text-gray-900" >
            <div className="w-3/12">
                <span>{item}</span>
            </div>
            <div className="w-4/12">
                <span>{item}</span>
            </div>
            <div className="w-4/12">
                <span>{data?.dataFirstRow![index]}</span>
            </div>
        </div>
    );
})
