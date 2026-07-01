import { GroupCodeKey, PermissionShortKey, checkPermission } from 'core-common';
import { CreateAdvanceRefundMoneyProvider, CreateTransferWithdrawalMoneyProvider, useManagementAdvanceMoneyContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, CollapseExtend } from 'web-components';
import { CreateAdvanceRefundMoney } from './create-advance-refund-money/create-advance-refund-money';
interface IProps {
}

export const AdvanceRefundMoneyHeader = observer(({ }: IProps) => {
  const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' });
  const { filter, itemUpdate, setCreateOrUpdate, isCreateOrUpdate, setItemUpdate } = useManagementAdvanceMoneyContext()

  return (
    <div>
      {!isCreateOrUpdate &&
        <div className='h-[52px] px-3 flex justify-between items-center border-b flex-none border-gray-100'>
          <span className='text-llg text-black font-medium'>{t('header')}</span>
          <div className='flex flex-row items-center space-x-4'>
            {checkPermission(GroupCodeKey.export_list)?.find(x => x === PermissionShortKey.add) &&
              <ButtonBase
                iconLeft='add-outline'
                label={t('create') || ''}
                size='xs'
                onClick={() => {
                  setItemUpdate(undefined)
                  setCreateOrUpdate(true)
                }}
                template='ActionBlueOutline'
                className='rounded-sm'
              />
            }
          </div>
        </div>
      }
      <CreateAdvanceRefundMoneyProvider>
        <CreateTransferWithdrawalMoneyProvider>
          <CollapseExtend isOpen={!!isCreateOrUpdate}>
            <CreateAdvanceRefundMoney />
          </CollapseExtend>
        </CreateTransferWithdrawalMoneyProvider>
      </CreateAdvanceRefundMoneyProvider>
    </div >
  );
});
