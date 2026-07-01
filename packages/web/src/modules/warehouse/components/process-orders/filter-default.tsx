import { Modal } from 'antd';
import classNames from 'classnames';
import { ORDER_TYPE } from 'core-model';
import { ListWareHouseModalProvider, useWarehouseSaleOrderContext } from 'core-modules';
import { IOrderV3 } from 'core-server';
import { observer } from 'mobx-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ModalConfirmationDelete } from 'src/based/components/custom/modal-confirmation-delete';
import { FilterSelectSalePoint } from 'src/modules/sale/components/orders/filter-select-sale-point';
import { FilterSelectUsersCreated } from 'src/modules/sale/components/orders/filter-select-user';
import { Colors } from 'web-assets';
import { ButtonAdd, ButtonBase, IconBase } from 'web-components';
import { ModalMassDenyOrder } from '../../containers/process-orders/modal-mass-deny-order/modal-mass-deny-order';

export const ProcesssFilterDefault = observer(() => {
  const [t, i18n, ready] = useTranslation('warehouse-process-order', { keyPrefix: 'list' });
  const { dataSelect, filter, onRefresh, setFilter, isShowFilter, setShowFilter, updateActionOrder } = useWarehouseSaleOrderContext();
  const [isOpenModalConfirmReception, setOpenModalConfirmReception] = useState(false)
  const [closeModalDeny, onCloseModalDeny] = useState(false)
  const dataTab = [
    {
      id: ORDER_TYPE.TYPE_POS,
      name: "POS",
    },
    {
      id: ORDER_TYPE.TYPE_TELESALES,
      name: "Telesales",
    },
  ]

  const onSelectStatus = (key) => {
    if (filter.type.includes(key)) {
      filter.type = filter.type.filter(x => x != key);
    } else {
      filter.type = [...filter.type, key];
    }
    onRefresh();
  }

  const menuAction = [
    {
      key: 2,
      icon: <IconBase icon="close-outline" size={12} color={"currentColor"} />,
      label: t("deny"),
      onClick: (e) => {
        onCloseModalDeny(true)
      },
    },
  ]

  const onTriggerFilter = () => {
    onRefresh()
  }
  const onUnSortFilter = () => {
    filter.type = [ORDER_TYPE.TYPE_POS, ORDER_TYPE.TYPE_TELESALES]
    filter.created_by_id = undefined
    filter.users_created = []
    filter.object_export_info = []
    filter.object_export_ids = undefined
    onRefresh()
    setShowFilter(false)
  }

  const getIds = (array: IOrderV3[]): number[] => {
    return array.map(item => item.id).filter((id): id is number => id !== undefined);
  }

  const handleConfirmReception = async () => {
    let ids = getIds(dataSelect)
    return await updateActionOrder(ids)
  }

  return (
    <>
      <div className="flex flex-col gap-0.5 px-3 py-2 border-t-[1px] border-gray-100 text-lmd text-gray-500">
        <div className='w-full h-10 flex flex-rơw justify-between'>
          <div className='flex flex-row items-center'>
            <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
            <span className='text-lmd text-gray-500 ml-[2px] flex-none mr-3 font-medium'>{t('source')}:</span>
            <div className='flex flex-row w-full items-center space-x-2 justify-between'>
              <div className='flex flex-row space-x-2'>
                {dataTab.map((item, index) => (
                  <button key={index}
                    className={classNames(
                      'flex items-center justify-center py-1 px-[10px] rounded-full',
                      { 'bg-gray-100 ': !filter?.type?.includes(item.id) },
                      { 'bg-blue-50 ': filter?.type?.includes(item.id) }
                    )}
                    onClick={() => {
                      onSelectStatus(item.id)
                    }}
                  >
                    <span
                      className={classNames(
                        'text-lmd text-blue-600',
                        { 'text-gray-500': !filter?.type?.includes(item.id) },
                        { 'text-blue-600': filter?.type?.includes(item.id) }
                      )}
                    >
                      {item.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
          {dataSelect.length > 0 &&
            <div onClick={(e) => e.stopPropagation()} className="flex flex-row space-x-2 items-center rounded-[2px]"                            >
              <ButtonAdd
                menus={menuAction}
                onClick={() => {
                  setOpenModalConfirmReception(true)
                }}
                iconLeft={"printer-outline"}
                label={t("accept") || ""}
                template="ActionBlueOutline"
              />
            </div>
          }
        </div>
        {isShowFilter && <div className='flex flex-row items-center mb-2'>
          <IconBase icon='profile-outline' size={14} color={Colors.gray[500]} />
          <span className='text-lmd text-gray-500 ml-[2px] mr-3 font-medium'>{t('created_by')}:</span>
          <div className='flex flex-row items-center space-x-2'>
            <FilterSelectUsersCreated
              filter={filter}
              // onRefresh={onRefresh}
              setFilter={setFilter}
            />
          </div>
        </div>}
        {isShowFilter && <div className='flex flex-row items-center mb-2 gap-0.5'>
          <IconBase icon='pos-outline' size={14} color={Colors.gray[500]} />
          <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('sale_point')}:</span>
          <div className='flex flex-row items-center space-x-2'>
            <FilterSelectSalePoint filter={filter}/>
          </div>
        </div>}
        {isShowFilter && <div className='border-gray-100 border-t flex flex-row p-2 justify-end space-x-2'>
          <ButtonBase
            label={t('cancel_filter') || ''}
            size='xs'
            onClick={() => onUnSortFilter()}
            template='ActionBase'
          />
          <ButtonBase
            label={t("apply") || ""}
            size='xs'
            onClick={() => onTriggerFilter()}
            template={"ActionBlue"}
            iconLeft='complete'
          />
        </div>}
      </div>

      <Modal
        closable={false}
        open={closeModalDeny}
        footer={null}
        onCancel={() => {
          onCloseModalDeny(false);
        }}
        className='ant-mass-deny-order'
      >
        <ListWareHouseModalProvider>
          <ModalMassDenyOrder
            dataSelect={dataSelect}
            onCloseModal={(value) => onCloseModalDeny(value)}
            onRefresh={onRefresh}
          />
        </ListWareHouseModalProvider>
      </Modal>
      {
        isOpenModalConfirmReception &&
        <ModalConfirmationDelete
          setOpen={value => setOpenModalConfirmReception(value)}
          openModal={isOpenModalConfirmReception}
          modalLabel={t('notification')}
          modalTitle={t('note')}
          modalContent={t('are_you_sure_you_want_to_reception_the_orders')}
          modalCancel={t('cancel')}
          modalSave={t('confirm')}
          onClickSave={() => handleConfirmReception()}
          onRefresh={onRefresh}
        />
      }
    </>
  );
});
