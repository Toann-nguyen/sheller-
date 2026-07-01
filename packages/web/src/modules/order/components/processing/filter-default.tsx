import { Modal } from 'antd';
import classNames from 'classnames';
import { ORDER_TYPE } from 'core-model';
import { ListWareHouseModalProvider, ProcessOrdersV3Context, ProcessOrdersV3ContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FilterSelectSalePoint } from 'src/modules/sale/components/orders/filter-select-sale-point';
import { FilterSelectUsersCreated } from 'src/modules/sale/components/orders/filter-select-user';
import { Colors } from 'web-assets';
import { ButtonBase, IconBase } from 'web-components';
import { ModalMulltiAssignOrder } from '../../containers/processing/modal-assign-order/modal-multi/modal-multi-assign-order';

export const ProcesssFilterDefault = observer(() => {
  const [t, i18n, ready] = useTranslation('process_order', { keyPrefix: 'list' });
  const { filter, onRefresh, setFilter, isShowFilter, dataSelect, setShowFilter } = useContext(ProcessOrdersV3Context) as ProcessOrdersV3ContextType;
  const [closeModalMultiAssign, onCloseModalMultiAssign] = useState<boolean>(false)

  const onAssign = () => {
    onCloseModalMultiAssign(true)
  }

  const dataFilter = [
    {
      id: ORDER_TYPE.TYPE_POS,
      label: "POS",
    },
    {
      id: ORDER_TYPE.TYPE_TELESALES,
      label: "Telesales",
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

  return (
    <>
      <div className="flex flex-col px-3 border-t-[1px] border-gray-100 text-lmd text-gray-500">
        <div className='flex flex-row justify-between items-center w-full h-10'>
          <div className='flex flex-row h-full items-center gap-0.5'>
            <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
            <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('source')}:</span>
            <div className='flex flex-row items-center space-x-2'>
              {dataFilter.map((item, index) => (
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
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
          {dataSelect.length > 0 && dataSelect.every((x) => x.state === 1) &&
            <ButtonBase
              size='xs'
              label={t('manage')!}
              iconLeft='storehouse-outline'
              onClick={onAssign}
              template='ActionBlueOutline'
            />
          }

        </div>
        {isShowFilter && <div className='flex flex-row items-center mb-2 gap-0.5'>
          <IconBase icon='profile-outline' size={14} color={Colors.gray[500]} />
          <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('created_by')}:</span>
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
      {closeModalMultiAssign &&
        <Modal
          closable={false}
          open={closeModalMultiAssign}
          footer={null}
          onCancel={() => {
            onCloseModalMultiAssign(false);
          }}
          className='ant-assign-order'
        >
          <ListWareHouseModalProvider items={dataSelect}>
            <ModalMulltiAssignOrder contextParent={ProcessOrdersV3Context} onCloseModal={(value) => onCloseModalMultiAssign(value)} />
          </ListWareHouseModalProvider>
        </Modal>
      }
    </>
  );
});
