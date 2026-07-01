import { Tabs } from "antd";
import classNames from "classnames";
import { RETURN_OBJ_TYPE } from "core-model";
import { MultipleSelectOrderContext, MultipleSelectOrderType, useCreateImportWarehousesContext } from "core-modules";
import { IQuantityCompound, ProductImportExtends } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, DatePickerCustom, IconBase } from "web-components";
import { ItemOrderSelect } from "./item-order-select";
import { ListOrderForMultipleSelect } from "./list-order";
import "./modal-mutiple-select-order.css";

interface IProps {
    onCloseModal: (value: boolean) => void;
    returnOptionType?: RETURN_OBJ_TYPE
}

export const ModalMutipleSelectOrder = observer(({ onCloseModal, returnOptionType }: IProps) => {
    const { dataSelect, setDataSelect, onRefresh, filter } = useContext(MultipleSelectOrderContext) as MultipleSelectOrderType;
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateImportWarehousesContext();
    const [activeIndex, setActiveIndex] = useState<number>(0);
    const onMultipleSelectOrder = (orders: any[]) => {
        orders.forEach(item => {
            item.products = item.sales_order_items.map((obj) => {
                let p = Object.assign(new ProductImportExtends(), obj);
                let newExpectedQty = new IQuantityCompound()
                newExpectedQty.unit = { id: obj.counting_unit_id, name: obj.counting_unit_name };
                newExpectedQty.quantity = obj.qty_ordered;
                p.id = obj.product_id
                p.image_ids = obj.image_ids
                p.expected_quantity = [newExpectedQty];
                p.return_quantity_items = [{ quantity: obj.qty_ordered, unit: { id: obj.counting_unit_id, name: obj.counting_unit_name } }]
                return p
            })
            data.order_list = [...data.order_list || [], item]
            setDataSelect([])
        })
    }

    return (
        <div className='flex flex-col justify-between'>
            <div className="flex px-4 py-4 justify-between border-b">
                <span className="font-medium text-llg">{t("order")}</span>
                <div className="flex space-x-1">
                    <DatePickerCustom
                        onChange={(start, end) => {
                            filter.types[0].start = start.format('DD-MM-YYYY');
                            filter.types[0].end = end.format('DD-MM-YYYY');
                            onRefresh();
                        }}
                        startDate={moment(filter.types[0].start, 'DD-MM-YYYY')}
                        endDate={moment(filter.types[0].end, 'DD-MM-YYYY')}
                    />
                    <button onClick={() => { onCloseModal(false) }}><IconBase icon="close-outline" /></button>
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
                    <div className="h-[430px] overflow-y-auto">
                        <ListOrderForMultipleSelect
                            returnOptionType={returnOptionType}
                        />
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
                            <ItemOrderSelect key={index} item={item} context={MultipleSelectOrderContext} />
                        ))}
                    </div>
                </Tabs.TabPane>
            </Tabs>

            <div className='flex flex-row justify-end items-center h-full w-full space-x-2 px-3  border-t-[1px] border-gray-100'>
                <ButtonBase label={t('button_cancel') || ''} onClick={() => onCloseModal(false)} />
                <ButtonBase
                    template='ActionBlueOutline'
                    size='xs'
                    label={t('button_done') || ''}
                    onClick={() => {
                        onCloseModal(false);
                        onMultipleSelectOrder(dataSelect)
                    }}
                />
            </div>
        </div>
    )
})