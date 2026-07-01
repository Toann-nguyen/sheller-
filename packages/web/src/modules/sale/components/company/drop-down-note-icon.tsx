import { Dropdown, Modal } from "antd";
import { observer } from "mobx-react";
import { useState } from "react";
import { IconBase } from "web-components";
const { confirm } = Modal

interface Iprops {
    icon: string;
    name: string;
    description: string;
    data: any;
}
export const DropdownNoteIcon = ({ icon, name, description, data }: Iprops) => {
    const [isOpen, setIsOpen] = useState(false);

    return <Dropdown
        trigger={["hover"]}
        open={isOpen}
        onOpenChange={(value) => setIsOpen(value)}
        dropdownRender={()=><ContentDropDown description={description} />}
        arrow
    >
        <div className="flex flex-row items-center space-x-1">
            <IconBase icon={icon} size={"16px"} color={"currentColor"} />
            <span className="text-lmd">{data}</span>
        </div>
    </Dropdown>
}


const ContentDropDown = observer(({ description }) => {

    return <>
        <div className="flex items-center justify-center shadow-[0_4px_16px_0px_#00000026] border-gray-500 bg-white text-gray-700 w-auto h-[36px] px-3 py-2.5 rounded">
            <span className="text-lmd">{description}</span>
        </div>
    </>
})
