import { Tabs } from "antd";
import classNames from "classnames";
import { MutipleSelectPurchaseOrderConctext, MutipleSelectPurchaseOrderType, useCreateImportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, DatePickerCustom, IconBase } from "web-components";
import { ItemPurchaseSelect } from "./item-puchase-select";
import { ListPurchaseOrderChosen } from "./list-purchase-order";
import "./modal-mutiple-order-choose.css";

interface IProps {
    onCloseModal: (value: boolean) => void;
    onSelected: (items) => void;
}

export const ModalMutipleOrderBillChoose = observer(({ onCloseModal, onSelected }: IProps) => {
    const { dataSelect, setDataSelect, onRefresh, filter } = useContext(MutipleSelectPurchaseOrderConctext) as MutipleSelectPurchaseOrderType;
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateImportWarehousesContext();
    const [activeIndex, setActiveIndex] = useState<number>(0);
    const onAddPurchaseOrder = (pruchaseOrders: any[]) => {
        onSelected(pruchaseOrders)
        setDataSelect([])
    }

    return (
        <div className='flex flex-col justify-between'>
            <div className="flex px-6 py-4 justify-between items-center">
                <span className="font-medium text-llg">{t("title")}</span>
                <div className="flex space-x-4">
                    <div className="bg-gray-50 px-3 py-1 flex space-x-4 rounded">
                        <div className='flex flex-row items-center space-x-1'>
                            <IconBase icon='detail-3' size={'16px'} />
                            <span className='text-md font-normal text-gray-700'>{t('created_at')}</span>
                        </div>
                        <DatePickerCustom
                            onChange={(start, end) => {
                                filter.types[0].start = start.format('DD-MM-YYYY');
                                filter.types[0].end = end.format('DD-MM-YYYY');
                                onRefresh();
                            }}
                            startDate={moment(filter.types[0].start, 'DD-MM-YYYY')}
                            endDate={moment(filter.types[0].end, 'DD-MM-YYYY')}
                        />
                    </div>
                    <button onClick={() => { onCloseModal(false) }}><IconBase icon="close-outline" size={16} /></button>
                </div>
            </div>

            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: 0, paddingInline: 8, paddingBottom: 0, height: 28 }}
                onChange={(index) => setActiveIndex(Number(index))}
                tabBarGutter={0}
            >
                <Tabs.TabPane
                    tab={
                        <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 rounded border-blue-600": activeIndex === 0 })}>
                            <span className={classNames('font-normal', { "text-blue-600": activeIndex === 0 })}>{t("all")}</span>
                        </div>
                    }
                    key={String(0)}
                >
                    <div className="h-[477px] overflow-y-auto">
                        <ListPurchaseOrderChosen />
                    </div>

                </Tabs.TabPane>

                {/* Tabs Của Selected */}
                <Tabs.TabPane
                    tab={
                        <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 rounded border-blue-600": activeIndex === 1 })}>
                            <span className={classNames('font-normal', { "text-blue-600": activeIndex === 1 })}>{t("selected")} ({dataSelect.length})</span>
                        </div>
                    }
                    key={String(1)}
                >
                    <div className="h-[477px] flex flex-col overflow-y-auto">
                        {dataSelect.map((item, index) => (
                            <ItemPurchaseSelect key={index} item={item} context={MutipleSelectPurchaseOrderConctext} />
                        ))}
                    </div>
                </Tabs.TabPane>
            </Tabs>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-end items-center h-full w-full space-x-2 px-3  border-t-[1px] border-gray-100'>
                    <ButtonBase label={t('button_cancel') || ''} onClick={() => onCloseModal(false)} />
                    <ButtonBase
                        template='ActionBlueOutline'
                        size='xs'
                        label={t('button_done') || ''}
                        onClick={() => {
                            onCloseModal(false);
                            onAddPurchaseOrder(dataSelect)
                        }}
                    />
                </div>
            </div>
        </div>
    );
})