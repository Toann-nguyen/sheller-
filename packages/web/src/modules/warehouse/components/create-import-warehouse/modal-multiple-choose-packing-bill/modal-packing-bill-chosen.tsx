import { Tabs } from "antd";
import classNames from "classnames";
import { WAREHOUSE_PACKING_TYPE } from "core-model";
import { MultipleSelectPackingBillContext, MultipleSelectPackingBillType, useCreateImportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, DatePickerCustom, IconBase, RadioGroup } from "web-components";
import { ItemPackingBill } from "./item-packing-bill";
import { ListPackingBill } from "./list-packing-bill";
import "./modal-packing-bill-chosen.css";

interface IProps {
    onCloseModal: (value: boolean) => void;
    selectType: WAREHOUSE_PACKING_TYPE;
    onSelected: (value: any) => void;
}

export const ModalMutiplePackingBillChosen = observer(({ selectType, onCloseModal, onSelected }: IProps) => {
    const { dataSelect, setDataSelect, onRefresh, setFilter, filter } = useContext(MultipleSelectPackingBillContext) as MultipleSelectPackingBillType;
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateImportWarehousesContext();
    const [activeIndex, setActiveIndex] = useState<number>(0);
    const dataRadioFilterOption = [
        {
            value: WAREHOUSE_PACKING_TYPE.ORDER,
            label: t('order')
        },
        {
            value: WAREHOUSE_PACKING_TYPE.COMBO,
            label: t('combo')
        },
        {
            value: WAREHOUSE_PACKING_TYPE.NEW_PRODUCT,
            label: t('combo_product')
        }
    ];


    useEffect(() => {
        filter.reason_type = selectType
        onRefresh()
    }, [selectType])

    const onAddManyPackingBill = (bills: any[]) => {
        onSelected(bills);
        setDataSelect([])
    }

    useEffect(() => {
        if (data.packing_bill_list && data.packing_bill_list.length > 0) {
            setDataSelect([...data.packing_bill_list])
        }
    }, [data.packing_bill_list])

    return (
        <div className='flex flex-col justify-between'>
            <div className="flex px-6 py-4 justify-between ">
                <span className="font-medium text-llg">{t("bill_packing_warehouse")}</span>
                <RadioGroup
                    value={filter.reason_type}
                    onChange={(value) => {
                        filter.reason_type = value
                        onRefresh()
                    }}
                    data={dataRadioFilterOption}
                    primary
                    disabled={data.packing_bill_list && data.packing_bill_list.length > 0 ? true : false}
                />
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
                    <div className="h-[477px] overflow-y-auto">
                        <ListPackingBill context={MultipleSelectPackingBillContext} />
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
                            <ItemPackingBill key={index} item={item} context={MultipleSelectPackingBillContext} />
                        ))}
                    </div>
                </Tabs.TabPane>
            </Tabs>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-end items-center h-full w-full space-x-2 px-3  border-t-[1px] border-gray-100'>
                    <ButtonBase size='xs' label={t('cancel') || ''} onClick={() => onCloseModal(false)} />
                    <ButtonBase
                        template='ActionBlueOutline'
                        size='xs'
                        label={t('button_done') || ''}
                        onClick={() => {
                            onCloseModal(false);
                            onAddManyPackingBill(dataSelect)
                        }}
                    />
                </div>
            </div>
        </div>
    );
})