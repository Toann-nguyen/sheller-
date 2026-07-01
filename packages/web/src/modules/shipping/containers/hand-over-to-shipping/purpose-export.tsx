import { mdiRadioboxBlank, mdiRadioboxMarked } from '@mdi/js';
import { Icon } from '@mdi/react';
import classNames from 'classnames';
import { useCreateExportWarehousesContext } from 'core-modules';
import { EXPORT_TYPE, EXPORT_TYPE_OPTION } from 'core-server';
import { observer } from 'mobx-react';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ExportForCustomer } from 'src/modules/warehouse/components/export-warehouse/create-items/export-options/export-for-customer';
import { Colors } from 'web-assets';

interface IProps {

}


export const ExportPurpose = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateExportWarehousesContext()

    const choseExportPurpose = [
        { value: EXPORT_TYPE.TRANSITION, label: t('warehouse_transition') },
        { value: EXPORT_TYPE.CUSTOMER, label: t('export_cargo_to_customer') },
        { value: EXPORT_TYPE.PACKING, label: t('export_for_packing') },
        { value: EXPORT_TYPE.FIX_OTHER, label: t('export_for_fix') },
        { value: EXPORT_TYPE.OTHER, label: t('other') },
    ]

    useEffect(() => {
        data.type = EXPORT_TYPE.CUSTOMER
        data.option_type = EXPORT_TYPE_OPTION.SHIPPING
    }, [data.id])
    return (
        <div className={classNames(" group2 flex-col")}>
            {choseExportPurpose.map((item, index) =>
                <div key={index} className='flex flex-col justify-start items-start'>
                    <button onClick={(e) => {
                        e.stopPropagation();
                    }}
                        disabled={data.step == (2 || 3)}
                        className="flex flex-row justify-start items-center space-x-2 mb-1"
                    >
                        {item.value != data.type ?
                            <Icon path={mdiRadioboxBlank}
                                size={"16px"} color={Colors.gray[300]}
                            />
                            :
                            <Icon path={mdiRadioboxMarked}
                                size={"16px"} color={Colors.blue[600]}
                            />
                        }
                        <span className={item.value == data.type ? "text-black text-md" : "text-gray-400 text-md"}>{item.label}</span>
                    </button>
                    <div className='w-full flex space-x-1 items-start flex-col'>
                        {item.value === EXPORT_TYPE.CUSTOMER && data.type === item.value &&
                            <ExportForCustomer disabled={true} />
                        }
                    </div>
                </div>
            )}
        </div>
    )
})

