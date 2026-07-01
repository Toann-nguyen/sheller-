import { Dropdown } from "antd";
import classNames from "classnames";
import { ContractTemplateModel } from "core-model";
import { AddvanceSettingAPI } from "core-server";
import { observer } from "mobx-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "../components/common";

interface IProps {
    disabled?: boolean
    contractTemplateId?: number
    placeholder?: string
    type?: number
    value?: ContractTemplateModel
    id?: number
    disable?: boolean
    onSelect?: (item: ContractTemplateModel) => void;
    clear?: () => void;
}
export const DropdownSelectContractTemplate = observer(({ disabled, placeholder, onSelect, value, type, id }: IProps) => {
    const [data, setData] = useState<ContractTemplateModel[]>([])
    const [openSelect, setOpen] = useState<boolean>(false);
    const [keyword, setKeyword] = useState<string>("")
    const [t] = useTranslation("common");

    useMemo(async () => {
        let param = {
            page: 1,
            type: type,
            is_active: 1,
            page_size: 100
        }
        let res = await AddvanceSettingAPI.getTemplateContractSList(param)
        if (res.Status) {
            setData(res.Data.data)
        }
    }, [type])

    let value_name: string | undefined = undefined;
    if (value && value?.name) {
        value_name = value?.name;
    }
    if (id) {
        value_name = data.find(x => x.id === id)?.name
    }

    const renderDropdown = () => {
        let contracts = data;
        if (keyword && keyword.length > 0) {
            contracts = data?.filter(x => x.name?.toLocaleLowerCase().includes(keyword.toLocaleLowerCase().trim()))
        }
        return (
            <div className='flex-none w-full bg-white shadow-lg h-[127px] '>
                <div className='flex flex-col h-full w-full rounded overflow-y-auto'>
                    {contracts.map((item, index) => (
                        <button
                            key={index}
                            className='flex-none p-2 w-full hover:bg-gray-50 border-b border-gray-100 text-left'
                            onClick={() => {
                                onSelect && onSelect(item)
                                setOpen(false);
                            }}
                        >
                            <span>{item.name}</span>
                        </button>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <Dropdown
            dropdownRender={() => renderDropdown()}
            disabled={disabled}
            open={openSelect}
            placement='bottom'
            trigger={['click']}
            arrow={{ pointAtCenter: true }}
            onOpenChange={(value) => setOpen(value)}
        >
            {openSelect ?
                <div onClick={(e) => e.stopPropagation()}>
                    <input
                        autoFocus
                        placeholder={placeholder}
                        className={`focus:outline-none bg-transparent focus:ring-2 
                                focus:ring-transparent text-black text-md
                                border-b-[1px] border-gray-100
                                h-6 w-full hover:none focus:border-blue-300`}
                        value={keyword}
                        onChange={(e) => {
                            setKeyword(e.target.value);
                            e.stopPropagation();
                        }}
                    />
                </div>
                :
                <button className='flex flex-row w-full items-center justify-between space-x-1 border-b-[1px] border-gray-100'
                    onClick={() => {
                        setOpen(true);
                    }}
                >
                    <span className={classNames("", { "text-gray-400": !value_name })}>{value_name ? value_name : placeholder}</span>
                    <IconBase icon='arrowdown' size={'16px'} />
                </button>
            }
        </Dropdown>
    );

})