import { mdiRadioboxBlank, mdiRadioboxMarked } from '@mdi/js';
import { Icon } from '@mdi/react';
import classNames from 'classnames';
import { useDetailExportContext } from 'core-modules';
import { EXPORT_TYPE } from 'core-server';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { DetailExportForCustomer } from './info-detail-export/option-detail-export/detail-option-customer';
import { DetailExportPackingOption } from './info-detail-export/option-detail-export/detail-option-packing';
import { DetailTransitionOption } from './info-detail-export/option-detail-export/detail-option-transition';
interface IProps {
}

export const DetailExportPurpose = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { detail } = useDetailExportContext();

    const choseExportPurpose = [
        { value: EXPORT_TYPE.TRANSITION, label: t('warehouse_transition') },
        { value: EXPORT_TYPE.CUSTOMER, label: t('export_cargo_to_customer') },
        { value: EXPORT_TYPE.PACKING, label: t('export_for_packing') },
        { value: EXPORT_TYPE.FIX_OTHER, label: t('export_for_fix') },
        { value: EXPORT_TYPE.OTHER, label: t('other') },
    ]
    
    return (
        <div className={classNames(" group2 flex-col")}>
            {choseExportPurpose.map((item, index) =>
                <div key={index} className='flex flex-col justify-start items-start'>
                    <button onClick={(e) => {
                        e.stopPropagation();
                    }}
                        className="flex flex-row justify-start items-center space-x-2 mb-1"
                    >
                        {detail?.type !== item.value ?
                            <Icon path={mdiRadioboxBlank}
                                size={"16px"} color={Colors.gray[800]}
                            />
                            :
                            <Icon path={mdiRadioboxMarked}
                                size={"16px"} color={Colors.blue[600]}
                            />
                        }
                        <span className="text-gray-900 text-md">{item.label}</span>
                    </button>
                    <div className='w-full flex space-x-1 items-start flex-col'>
                        {item.value === EXPORT_TYPE.CUSTOMER && detail.type === item.value &&
                            <DetailExportForCustomer />
                        }
                        {item.value === EXPORT_TYPE.TRANSITION && detail.type === item.value &&
                            <DetailTransitionOption />
                        }
                        {item.value === EXPORT_TYPE.PACKING && detail.type === item.value &&
                            <DetailExportPackingOption />
                        }
                        {item.value === EXPORT_TYPE.FIX_OTHER && detail.type === item.value &&
                            <div></div>
                        }
                    </div>
                </div>
            )}
        </div>

    )
})

