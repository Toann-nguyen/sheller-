import { IUser } from "core-model";
import { useTranslation } from "react-i18next";
import { RadioGroup } from "web-components";
import { SelectShippingUnitContainer, SelectStaffWarehouseContainer } from "web-container";

interface IProps {
    item?: string;
    setItem?: any;
    shippingUnit?: number;
    setShippingUnit?: any;
    shipper?: IUser;
    setShipper?: any;
}

export const WarehouseShippingMethod = ({ item, setItem, shippingUnit, setShippingUnit, shipper, setShipper }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    let dataShip = [
        { value: 'dvvc', label: t('dvvc') },
        { value: 'staff_warehouse', label: t('staff_warehouse') },
        { value: 'vendor', label: t('vendor') },
        { value: 'other', label: t('other') },
    ];

    return (
        <div className="w-full flex flex-col">
            <span className="font-medium text-black text-lmd">2.1 {t('ship_by')}:</span>
            <div className="flex flex-row items-center space-x-4 mt-[7px]">
                <RadioGroup
                    data={dataShip}
                    onChange={(item) => setItem(item)}
                />
            </div>

            {(item && item == 'dvvc') && (
                <SelectShippingUnitContainer
                    isFirstSearch
                    label={t('other_shipping_unit') || ''}
                    placeholder={t('enter_search_shipping_unit') || ''}
                    onSelect={(value) => setShippingUnit(value)}
                    item={shippingUnit}
                />
            )}
            {(item && item == 'staff_warehouse') && (
                <SelectStaffWarehouseContainer
                    isFirstSearch
                    label={t('other_staff_warehouse') || ''}
                    placeholder={t('enter_search_warehouse_staff') || ''}
                    onSelect={(value) => setShipper(value)}
                    item={shipper}
                />
            )}
        </div>
    );
}