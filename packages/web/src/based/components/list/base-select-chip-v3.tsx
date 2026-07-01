import { ReactNode } from "react";

interface IProps {
    title: string;
    showSelectAll?: boolean;
    onChangeAll: () => void;
    data?: any[];
    renderItem: (item) => ReactNode
}
export const BaseSelectChipV3 = ({ data, renderItem, title }) => {
    return <div className="flex flex-row space-y-[3px] space-x-2 w-full items-center">
        <span className=""> {title} : </span>
        <div className="pb-1 flex flex-row flex-wrap gap-2 ">
            {data?.map((item, index) => renderItem(item, index)
            )}
        </div>
    </div>
}