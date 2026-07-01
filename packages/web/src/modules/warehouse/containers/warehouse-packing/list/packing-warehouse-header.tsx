import { GroupCodeKey, PermissionShortKey, checkPermission } from 'core-common';
import { CreatePackingWareHousesContextProvider, useManagementPackingWarehousesContext } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, CollapseExtend, DatePickerCustom, IconBase } from 'web-components';
import { CreatePackingWarehouseContainer } from '../create-packing-warehouse/create-packing-warehouse';
interface IProps {
}

export const PackingWarehouseHeaderContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing');
    const { filter, itemUpdate, setCreateOrUpdate, isCreateOrUpdate } = useManagementPackingWarehousesContext()
    const divRef = useRef<HTMLDivElement>(null)
    useEffect(() => {
        if (isCreateOrUpdate || itemUpdate) {
            setTimeout(() => {
                divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
            }, 200)
        }
    }, [isCreateOrUpdate, itemUpdate])

    return (
        <div>
            {!isCreateOrUpdate &&
                <div className='h-12 px-3 flex justify-between items-center border-b flex-none border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('header_title')}</span>
                    {!isCreateOrUpdate &&
                        <div className='flex flex-row space-x-4'>
                            <div className='flex flex-row items-center space-x-1'>
                                <IconBase icon='sort-outline' size={'16px'} />
                                <span className='text-md font-normal'>{t('created_at')}</span>
                            </div>
                            <DatePickerCustom
                                onChange={(start, end) => {
                                    filter!.start = start;
                                    filter!.end = end;
                                }}
                                startDate={moment(filter?.start)}
                                endDate={moment(filter?.end)}
                            />
                            {checkPermission(GroupCodeKey.packing_list)?.find(x => x === PermissionShortKey.add) &&
                                <ButtonBase
                                    iconLeft='add-outline'
                                    label={t('create') || ''}
                                    size='xs'
                                    onClick={() => setCreateOrUpdate(true)}
                                    template='ActionBlueOutline'
                                />
                            }
                        </div>
                    }
                </div>
            }
            <CreatePackingWareHousesContextProvider>
                <CollapseExtend isOpen={!!isCreateOrUpdate}>
                    <div ref={divRef}>
                        <CreatePackingWarehouseContainer />
                    </div>
                </CollapseExtend>
            </CreatePackingWareHousesContextProvider>
        </div>
    );
});
