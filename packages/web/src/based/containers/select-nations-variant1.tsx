import { Dropdown } from 'antd';
import classNames from 'classnames';
import { AdministrativeUnit } from 'core-model';
import { ListNationsProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { IconBase } from '../components/common';

interface IProps {
    type: 'nation'
    value?: AdministrativeUnit;
    callbackAdress: (value: any) => void;
    disable?: boolean;
}
export const SelectNationVariant1 = observer((props: IProps) => {
    const [t] = useTranslation('common', { keyPrefix: "select_address" })
    const [openSelect, setOpen] = useState<boolean>(false);
    let provider = useMemo(() => {
        switch (props.type) {
            case 'nation': {
                let p = new ListNationsProvider();
                p.refreshData();
                return p;
            }
        }
    }, [props.type]);

    const renderDropdown = () => {
        return (
            <div className='flex-none w-full bg-white shadow-lg h-[127px] '>
                <div className='flex flex-col h-full w-full rounded overflow-y-auto'>
                    {provider?.data?.map((item, index) => (
                        <button
                            key={index}
                            className='flex-none h-7 w-full'
                            onClick={() => {
                                props.callbackAdress(item);
                                setOpen(false);
                            }}
                        >
                            <div className='flex w-full h-full hover:bg-gray-50 items-center px-3'>
                                <span>{item.country_name}</span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        );
    };

    let placeholder;
    if (props.type === "nation") {
        placeholder = t("select_nation")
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
                    <button className='flex flex-row w-full items-center justify-between space-x-1 border-b-[1px] border-gray-100'>
                        <span className={classNames("", { "text-gray-400": !props.value?.country_name })}>{props.value?.country_name ? props.value.country_name : placeholder}</span>
                        <IconBase icon='arrowdown' size={'16px'} />
                    </button>
                </Dropdown>
            )}
        </div>
    );
});
