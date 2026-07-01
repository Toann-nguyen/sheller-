import { useManagementShippingProcessContext } from "core-modules";
import { observer } from "mobx-react";
interface IProps {
    item: string;
    index: number;
}
export const ItemImport = observer(({ item, index }: IProps) => {
    const { dataShippingProcess } = useManagementShippingProcessContext()
    return (
        <div className="flex flex-row py-1.5 text-gray-900 items-center" >
            <div className="w-4/12">
                <span>{item}</span>
            </div>
            <div className="w-4/12">
                <span>{item}</span>
            </div>
            <div className="w-4/12">
                <span>{dataShippingProcess?.dataFirstRow![index]}</span>
            </div>
        </div>
    );
})
