import { Modal } from "antd";
import { IOrderDetailV3, OrderAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase, ImageView } from "web-components";
import { ListProcessingWarehouse } from "./list-processing-warehouse";


interface IProps {
  isOpenModal: any
  onCloseModal: (value: boolean) => void;
  orderItem?: IOrderDetailV3;
  itemSelected?: any;
  setItemSelected: (value: any) => void;
}

export const ModalChooseProcessingWarehouse = observer(({ onCloseModal, isOpenModal, orderItem, itemSelected, setItemSelected }: IProps) => {
  const [t] = useTranslation("process_order", { keyPrefix: "modal_assign_order" });


  return (
    <Modal
      closable={false}
      open={isOpenModal !== undefined}
      style={{ height: '100vh' }}
      zIndex={9999}
      footer={null}
      onCancel={() => {
        onCloseModal(false);
      }}
      className="custome-modal-select-tracker"
    >
      <ContentModal
        item={orderItem}
        onCloseModal={onCloseModal}
        itemSelected={itemSelected}
        setItemSelected={setItemSelected}
      />
    </Modal>
  )

})

interface IProps2 {
  item?: IOrderDetailV3;
  onCloseModal: (value: boolean) => void;
  itemSelected?: any;
  setItemSelected: (value: any) => void;
}

const ContentModal = ({ onCloseModal, item, itemSelected, setItemSelected }: IProps2) => {
  const [t] = useTranslation("process_order", { keyPrefix: "modal_assign_order" });
  const [timeHistory, setTimeHistory] = useState<any>(null)
  const [isFetching, setFetching] = useState(false)
  const [itemWarehouse, setItemWarehouse] = useState<any>()

  const handleCloseModal = () => {
    onCloseModal(false);
  }

  useMemo(async () => {
    try {
      if (item?.id) {
        const resApi = await OrderAPI.stateHistoryWarehouse(item?.id)
        if (resApi.Status) {
          setTimeHistory(resApi?.Data?.data?.[0]?.created_at)
        }
      }
    } catch (err) {
      console.log(err)
    }
  }, [item?.id])

  const handleComplete = () => {
    if (itemWarehouse) {
      onCloseModal(false)
      setItemSelected(itemWarehouse)
    }
  }

  return (
    <div className='flex flex-col justify-between' onClick={(e) => e.stopPropagation()}>
      <div className='flex-none h-[52px] w-full'>
        <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
          <span className='text-llg text-black font-medium'>{t('select_processing_warehouse')}</span>
          <button onClick={() => handleCloseModal()} >
            <IconBase icon='close-outline' size={20} color={Colors.black} />
          </button>
        </div>
      </div>
      <div className='flex flex-row '>
        <div className='w-[359px] flex-none border-r border-gray-100'>
          <div className="h-[142px] flex flex-col border-b border-gray-100 gap-2 px-4 py-3">
            <span className="text-llg font-medium text-gray-900">Đơn hàng #{item?.code}</span>
            <div className="text-lmd text-gray-700 flex items-center gap-2">
              <IconBase icon='clock-outline' size={16} color={"currentColor"} />
              <span>{moment(item?.created_at)?.format("DD/MM/YYYY")}</span>
            </div>
            <div className="text-lmd text-gray-700 flex items-center gap-2">
              <IconBase icon='saler-outline' size={16} color={"currentColor"} />
              <span>{item?.created_by_name}</span>
            </div>
            <div className="text-lmd text-gray-700 flex items-center gap-2">
              <IconBase icon='pos2-outline' size={16} color={"currentColor"} />
              <span>{`${t('sale_point')} `} {item?.is_pos_order ? item?.pos_info?.name : 'Telesales/Chat'}</span>
            </div>
            <div className="text-lmd text-gray-700 flex items-center gap-2">
              <IconBase icon='history-outline' size={16} color={"currentColor"} />
              {timeHistory ? <span>{moment(timeHistory)?.format("HH:mm DD/MM/YYYY")}</span> : <span className="text-orange-400">{t('never_delivered')}</span>}

            </div>

          </div>
          <div className="h-9 px-4 flex items-center justify-between border-b border-gray-100">
            <span className="">{t('product')}</span>
            <span>{t('qty')}</span>
          </div>
          <div className='h-[318px] overflow-y-auto'>
            <div className="w-full flex flex-col">
              {item?.sales_order_items?.map(it => (
                <div key={it?.id} className="h-[114px] flex flex-row p-[6px] px-4 py-3 justify-between border-b gap-3">
                  <div className="flex gap-3">
                    <ImageView id={it?.image_ids?.[0]} className="w-[60px] h-[60px] object-cover flex-none" />
                    <div className="flex flex-col">
                      <span className="font-medium text-lmd text-gray-900 line-clamp-2 mb-1">{it?.name}</span>
                      <span className="text-lxs mb-0.5 text-gray-700">{t('barcode')}: {it?.barcode}</span>
                      <span className="text-lxs text-gray-700">SKU: {it?.sku}</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1 items-end">
                    {it?.quantity?.map((it2, index2) => (
                      <div key={index2} className='space-x-1 text-lmd text-gray-700'>
                        <span>{it2?.qty_ordered}</span>
                        <span>{it2?.counting_unit_name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="w-[541px] h-[496px]">
          <ListProcessingWarehouse
            itemSelected={itemSelected}
            itemWarehouse={itemWarehouse}
            setItemWarehouse={setItemWarehouse}
          />
        </div>
      </div>
      <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
        <ButtonBase label={t('cancel') || ''} size='xs'
          onClick={handleCloseModal}
        />
        <ButtonBase
          template='ActionBlue'
          size='xs'
          label={t('handed_over_for_processing') || ''}
          iconLeft="complete"
          onClick={() => { handleComplete() }}
        />
      </div>
    </div>
  )
}
