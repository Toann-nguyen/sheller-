import { Dropdown, MenuProps } from "antd";

type dataProp = {
    label: string;
    key: number;
}

interface IProp {
    className?: string;
    onSelect?: (key: any) => void;
    dataDrop: dataProp[];
    label: string;
}

export const DropdownTextInline = ({ onSelect, dataDrop, label, className }: IProp) => {
    const items: MenuProps['items'] = dataDrop
    return (
        <Dropdown
            menu={{
                items,
                selectable: true,
                onClick: ({ key }) => {
                    onSelect && onSelect(key)
                },
            }}
            trigger={["click"]}
        >
            <span onClick={() => { }} className={className}>
                {label}
            </span>
        </Dropdown>
    )
}