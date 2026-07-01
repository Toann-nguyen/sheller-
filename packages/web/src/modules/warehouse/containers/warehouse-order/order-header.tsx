import { MenuProps } from 'antd';
import { StatusSortWarehouse } from 'core-assets';
import { GroupCodeKey, PermissionShortKey, checkPermission } from 'core-common';
import { OrderWarehouseListContextType } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, DatePickerCustom, IconBase } from 'web-components';
interface IProps {
    context: any;
}

export const OrderHeaderContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'order_list' });
    const { filter, setCreate, isCreate, onRefresh } = useContext(props.context) as OrderWarehouseListContextType;

    const items: MenuProps['items'] = [
        {
            key: StatusSortWarehouse.created_at,
            label: t('created_at_new'),
        },
        {
            key: StatusSortWarehouse.assign_at,
            label: t('created_at_old'),
        },
    ];

    return (
        <div className='h-[52px] px-3 flex justify-between items-center border-b flex-none border-gray-100'>
            <span className='text-llg text-black font-medium'>{t('header')}</span>
            <div className="flex flex-row space-x-4">
                <div className="flex flex-row items-center space-x-1">
                    <IconBase icon="sort-outline" size={"16px"} />
                    <span className="text-md font-normal">{t('date_import')}</span>
                    <IconBase icon="arrowdown" size={"16px"} />
                </div>
                <DatePickerCustom
                    onChange={(start, end) => {
                        filter.types[0].start = start.format('DD-MM-YYYY');
                        filter.types[0].end = end.format('DD-MM-YYYY');
                        onRefresh()
                    }}
                    startDate={moment(filter.types[0].start, "DD-MM-YYYY")}
                    endDate={moment(filter.types[0].end, "DD-MM-YYYY")}
                />
                {checkPermission(GroupCodeKey.purchase_order_lists)?.find(x => x === PermissionShortKey.add) &&
                    <ButtonBase
                        iconLeft='add-outline'
                        label={t('create') || ''}
                        size='xs'
                        onClick={() => {
                            setCreate(true)
                            onRefresh()
                        }}
                        template="ActionBlueOutline"
                    />
                }
            </div>
        </div>
    );
});
