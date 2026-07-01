import { mdiRadioboxBlank, mdiRadioboxMarked } from '@mdi/js';
import { Icon } from '@mdi/react';
import { useDetailImportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { InputEditing } from 'web-components';

interface IProps {
}

export const PurposeDefault = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { detail } = useDetailImportWarehousesContext();

    const dataPlace = [
        { key: 1, label: t('vendor_warehouse') },
        { key: 2, label: t('company_warehouse') },
        { key: 3, label: t('other_place') },
    ]

    return (
        <div className="w-full flex flex-col">
            <span className='text-lmd font-medium text-black mb-[6px]'>{t('tab_recive')}:</span>
            {dataPlace.map((item, index) =>
                <div key={index}>
                    <button
                        disabled={(detail?.step !== 1) ? true : false}
                        className="flex items-center space-x-1" >
                        <div className='w-6 h-6 flex flex-none justify-center items-center hover:bg-gray-200 active:bg-gray-200 active:border-gray-300 active:border rounded-full'>
                            {item.key != detail.delivery_receive_location_type ?
                                <Icon path={mdiRadioboxBlank}
                                    size={"16px"} color={Colors.gray[700]}
                                />
                                :
                                <Icon path={mdiRadioboxMarked}
                                    size={"16px"} color={Colors.blue[600]}
                                />
                            }
                        </div>
                        <span className={detail.delivery_receive_location_type === item.key ? "text-black text-md" : "text-gray-900 text-md"}>{item.label}</span>
                    </button>
                    <div className='px-7'>
                        {(detail.delivery_receive_location_type === 2 && item.key === 2 && detail?.warehouse) &&
                            <span className='text-md'>{detail?.warehouse?.name}</span>
                        }
                        {(detail.delivery_receive_location_type === 3 && item.key === 3) &&
                            <InputEditing
                                disabled
                                className='mt-[2px]'
                                value={detail?.delivery_receive_location}
                            />
                        }
                    </div>
                </div>
            )}
        </div >
    );
})