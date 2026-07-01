import { Dropdown } from "antd";
import { MenuItemType } from "antd/es/menu/hooks/useItems";
import { observer } from "mobx-react";
import { IconBase } from "../components/common";

interface IProps {
    disabled?: boolean;
    menus: MenuItemType[];
    keySelected: string;
    defaultSelectedKeys: string
    onSelect?: (key: string) => void;
}
export const DropdownSelectFilterByDataInput = observer((props: IProps) => {

    return (
        <Dropdown
            trigger={["click"]}
            menu={{
                items: props.menus,
                selectable: true,
                defaultSelectedKeys: [props.defaultSelectedKeys],
                onSelect: (selected) => {
                    props.onSelect && props.onSelect(selected.key)
                },
            }}
        >
            <button className="space-x-1 border border-gray-100 px-3 py-2">
                <span className="text-lmd font-medium">  {props.keySelected ? props.menus?.filter(x => x!.key == props.keySelected).map((item => item?.label)) : props.menus[0].label}</span>
                <IconBase icon="arrowdown" size={"16px"} />
            </button>
        </Dropdown>
    )
})
