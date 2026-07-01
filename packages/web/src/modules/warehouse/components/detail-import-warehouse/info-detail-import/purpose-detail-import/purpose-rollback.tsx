import { INVENTORY_IMPORT_STATUS, RETURN_OBJ_TYPE } from "core-model";
import { useDetailImportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { RadioGroup } from 'web-components';
import { DetailImportReturnByCustomer } from "./rollback-object-option/return-by-customer";
import { DetailImportReturnByEmployee } from "./rollback-object-option/return-by-employee";
import { DetailImportReturnByShippingVendor } from "./rollback-object-option/return-by-shipping-vendor";


interface IProps {
}

export const PurposeRollBack = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { detail } = useDetailImportWarehousesContext();
    const dataPlace = [
        { value: 1, label: t('return_by_shipping_vendor') },
        { value: 2, label: t('employee') },
        { value: 3, label: t('customer') },
        { value: 4, label: t('other') },
    ]


    return (
        <div className="w-full flex flex-col">
            <span className='text-lmd font-medium text-black mb-[6px]'>{t('return_object')}:</span>
            <RadioGroup
                data={dataPlace} primary
                disabled={detail?.step !== INVENTORY_IMPORT_STATUS.STATUS_NEW}
                value={detail.return_object_type} />

            {detail.return_object_type == RETURN_OBJ_TYPE.RETURN_OBJ_TYPE_SHIPPING_VENDOR &&
                <DetailImportReturnByShippingVendor />
            }
            {detail.return_object_type == RETURN_OBJ_TYPE.RETURN_OBJ_TYPE_EMPLOYEE &&
                <DetailImportReturnByEmployee />
            }
            {detail.return_object_type == RETURN_OBJ_TYPE.RETURN_OBJ_TYPE_CUSTOMER &&
                <DetailImportReturnByCustomer />
            }
            {detail.return_object_type == RETURN_OBJ_TYPE.RETURN_OBJ_TYPE_OTHER &&
                <div></div>
            }

        </div >
    );
})