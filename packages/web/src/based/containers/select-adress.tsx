import { Dropdown } from 'antd';
import classNames from 'classnames';
import { CutSignOfVietNamese } from 'core-common';
import { ListDistrictsProvider, ListProvincesProvider, ListWardsProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useEffect, useMemo, useReducer, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { IconBase } from '../components/common';

interface IProps {
    type: 'city' | 'district' | 'wards';
    value?: any;
    provinceId?: string;
    districtId?: string;
    callbackAdress: (value: any) => void;
    disable?: boolean;
}
export const SelectAdress = observer((props: IProps) => {
    const [t] = useTranslation('common', { keyPrefix: "select_address" })
    const [openSelect, setOpen] = useState<boolean>(false);
    const [keyword, setKeyword] = useState<string>()
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    let provider = useMemo(() => {
        switch (props.type) {
            case 'city': {
                let p = new ListProvincesProvider();
                p.refreshData();
                return p;
            }
            case 'district': {
                let p = new ListDistrictsProvider(props.provinceId!);
                p.refreshData();
                return p;
            }
            case 'wards': {
                let p = new ListWardsProvider(props.districtId!);
                p.refreshData();
                return p;
            }
        }
    }, [props.type, props.provinceId, props.districtId]);
    useEffect(() => {
        setTimeout(() => {
            forceUpdate();
        }, 1500)
    }, [])


    const renderDropdown = () => {
        let data = provider?.data;
        if (keyword && keyword.length > 0) {
            data = provider?.data?.filter(x => CutSignOfVietNamese(x.name?.toLowerCase()).includes(CutSignOfVietNamese(keyword?.toLowerCase())))
        }
        return (
            <div className='flex-none w-full bg-white shadow-lg h-[127px] '>
                <div className='flex flex-col h-full w-full rounded overflow-y-auto'>
                    {data.map((item, index) => (
                        <button
                            key={index}
                            className='flex-none h-7 w-full'
                            onClick={() => {
                                props.callbackAdress(item);
                                setOpen(false);
                            }}
                        >
                            <div className='flex w-full h-full hover:bg-gray-50 items-center px-3'>
                                <span>{item.name}</span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        );
    };

    let placeholder;
    if (props.type === "city") {
        placeholder = t("select_city")
    }
    if (props.type === "district") {
        placeholder = t("select_district")
    }
    if (props.type === "wards") {
        placeholder = t("select_ward")
    }

    let value_name = undefined;
    if (props.value?.name) {
        value_name = props.value?.name;
    }
    if (props.value && !props.value?.name) {
        value_name = provider.data.find(x => x.gso_id === props.value)?.name;
    }
    return (
        <div className='flex w-full h-full'>
            {provider && (
                <Dropdown
                    dropdownRender={() => renderDropdown()}
                    disabled={props.disable}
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
                                className={`focus:outline-none bg-transparent focus:ring-2 
                                focus:ring-transparent text-black text-md
                                border-b-[1px] border-gray-100
                                h-6 w-full hover:none`}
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
            )}
        </div>
    );
});
