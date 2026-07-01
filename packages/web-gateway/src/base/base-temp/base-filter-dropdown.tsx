import { Dropdown } from "antd";
import { observer } from "mobx-react";
import { IconBase } from "web-components";
interface DataModal {
    key: string,
    label: string
}

interface IProps {
    data: DataModal[],
    select: string;
    setSelect: (value: string) => void

}

export const BaseFilterDropdown = observer(({ data, select, setSelect }: IProps) => {

    return <Dropdown
        trigger={['click']}
        menu={{
            items: data as any,
            onClick: (e) => setSelect(e.key)
        }} >
        <button className=' bg-white whitespace-nowrap space-x-1 flex flex-row items-center border border-gray-100 px-3 py-2'>
            <span className="text-lmd">{data?.find(x => x.key == select)?.label}</span>
            <IconBase icon="arrowdown" size={"16px"} />
        </button>
    </Dropdown>
})