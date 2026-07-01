import { Dropdown } from "antd";
import classNames from "classnames";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface DataModel {
    id: number;
    label: string

}

interface IProps {
    data: DataModel[];
    items: number[];

}

export const SelectMultiDropdown = observer(({ data, items }: IProps) => {
    const [t, i18n] = useTranslation("camera");
    const [openDropdown, setOpenDropdown] = useState<boolean>(false);

    const onSelectID = (id) => {
        const isIdExists = items.includes(id);

        if (!isIdExists) {
            items.push(id);
        }
    }
    function handleRemoveButtonClick(idToRemove) {
        const index = items.indexOf(idToRemove);
        if (index !== -1) {
            items.splice(index, 1);
        }
    }

    const renderDropdown = () => {
        return (
            <div className=' flex-none bg-white w-[300px] h-[160px] border drop-shadow-lg rounded-md'>
                <div className='flex flex-col h-full w-[300px] rounded overflow-y-auto'>
                    {data.map(item => (
                        <button
                            className="w-full p-2 hover:bg-gray-50 text-start"
                            onClick={() => {
                                onSelectID(item.id)
                                setOpenDropdown(false);
                            }}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>
        );
    };

    return <Dropdown
        overlay={() => renderDropdown()}
        open={openDropdown}
        placement='bottom'
        trigger={['click']}
        arrow={{ pointAtCenter: true }}
        onOpenChange={(value) => {
            setOpenDropdown(value);

        }}
    >
        <div className='flex flex-row w-full items-center justify-between space-x-1 border-gray-100'>
            <div className="flex flex-col w-full">
                <div className="py-2 flex flex-row items-center caret-green-300 focus-within:border-green-300 border rounded">
                    {openDropdown && items.length <= 0 ?
                        <input className={classNames("border-none  outline-none px-2 text-md ")}
                            placeholder={t("choose_group") || ""}
                            value={t("choose_group") || ""}
                            readOnly
                        />
                        :
                        <div onClick={(e) => e.stopPropagation()} className="  px-2 gap-3 flex flex-row flex-wrap">
                            {items.map((id) => (
                                <button key={id} className=" text-green-600 px-2  rounded-full bg-green-50 self-center">
                                    <span> {data.find((item) => item.id === id)?.label} </span>
                                    <button onClick={() => { handleRemoveButtonClick(id) }}>
                                        <IconBase icon="close-outline" color={Colors.gray[500]} size={16} />
                                    </button>
                                </button>
                            ))}
                        </div>}
                    {!openDropdown && <IconBase icon="add-outline" size={16} color={Colors.blue[400]} />}
                </div>
            </div>
        </div>
    </Dropdown>
})