import { GroupCodeKey, PermissionShortKey, checkPermission } from 'core-common';
import { CreateTransferContextProvider, useManagementTransferWarehouseWarehousesContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, CollapseExtend, DatePickerCustom, IconBase } from 'web-components';
import { CreateTransferContainer } from './create-transfer/create-transfer';
interface IProps {
}

export const TransferWarehouseHeaderContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('transfer');
    const { filter, itemUpdate, setCreateOrUpdate, isCreateOrUpdate } = useManagementTransferWarehouseWarehousesContext()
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
                        <div className='flex flex-row space-x-4 items-center'>
                            <div className='flex flex-row space-x-4 h-[42px] bg-gray-50 px-3'>
                                <div className='flex flex-row items-center space-x-1'>
                                    <IconBase icon='detail-3' size={'16px'} />
                                    <span className='text-md font-normal'>{t('date_import')}</span>
                                </div>
                                <DatePickerCustom
                                    onChange={(start, end) => {
                                        filter!.start = start;
                                        filter!.end = end;
                                    }}
                                    startDate={filter!.start}
                                    endDate={filter!.end}
                                />
                            </div>
                            {checkPermission(GroupCodeKey.stock_transfer_lists)?.find(x => x === PermissionShortKey.add) &&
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
            <CreateTransferContextProvider>
                <CollapseExtend isOpen={!!isCreateOrUpdate}>
                    <div ref={divRef}>
                        <CreateTransferContainer />
                    </div>
                </CollapseExtend>
            </CreateTransferContextProvider>
        </div>
    );
});
