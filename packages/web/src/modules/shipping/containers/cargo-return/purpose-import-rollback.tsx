import { mdiRadioboxBlank, mdiRadioboxMarked } from '@mdi/js';
import { Icon } from '@mdi/react';
import { RETURN_OBJ_TYPE } from "core-model";
import { useCreateImportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ReturnByShippingVendor } from "src/modules/warehouse/components/create-import-warehouse/purpose-import/rollback-object-option/return_by_shipping_vendor";
import { Colors } from 'web-assets';

interface IProps {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

export const PurposeImportRollBack = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateImportWarehousesContext();

    const dataPlace = [
        { value: 1, label: t('return_by_shipping_vendor') },
        { value: 2, label: t('employee') },
        { value: 3, label: t('customer') },
        { value: 4, label: t('other') },
    ]

    return (
        <div className="w-full flex flex-col">
            <span className='text-lmd font-medium text-black mb-[6px]'>{t('return_object')}:</span>
            <div className='flex flex-row space-x-4'>
                {dataPlace.map((item, index) =>
                    <div key={index} className='flex flex-row justify-start items-start'>
                        <button onClick={(e) => {
                            e.stopPropagation();
                        }}
                            disabled={data.step == (2 || 3)}
                            className="flex flex-row justify-start items-center space-x-2 mb-1"
                        >
                            {item.value != data.return_object_type ?
                                <Icon path={mdiRadioboxBlank}
                                    size={"16px"} color={Colors.gray[300]}
                                />
                                :
                                <Icon path={mdiRadioboxMarked}
                                    size={"16px"} color={Colors.blue[600]}
                                />
                            }
                            <span className={item.value == data.return_object_type ? "text-black text-md" : "text-gray-400 text-md"}>{item.label}</span>
                        </button>
                    </div>
                )}
            </div>
            <div className='w-full'>
                {data.return_object_type == RETURN_OBJ_TYPE.RETURN_OBJ_TYPE_SHIPPING_VENDOR &&
                    <ReturnByShippingVendor checkValidateCallBack={props.checkValidateCallBack} clearErrorCallBack={props.clearErrorCallBack} />
                }
            </div>
        </div >
    );
})