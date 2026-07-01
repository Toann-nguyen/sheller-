import { Tabs } from "antd";
import classNames from "classnames";
import { REFERENCE_SUBTAB } from "core-model";
import { MultipleSelectExportBillContext, MultipleSelectExportBillType, useCreateImportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, DatePickerCustom, IconBase, RadioGroup } from "web-components";
import { ItemExportBill } from "./item-export-bill";
import { ListExportBills } from "./list-export-bill";
import "./modal-export-bill-chosen.css";

interface IProps {
    onCloseModal: (value: boolean) => void;
    onSelected: (value: any) => void;
    selectType?: REFERENCE_SUBTAB;
}

export const ModalMutipleExportBillChosen = observer(({ onCloseModal, onSelected, selectType }: IProps) => {
    const { dataSelect, setDataSelect, onRefresh, filter } = useContext(MultipleSelectExportBillContext) as MultipleSelectExportBillType;
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [activeIndex, setActiveIndex] = useState<number>(0);
    const { data } = useCreateImportWarehousesContext()
    const dataRadioFilterOption = [
        {
            value: REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PRODUCT,
            label: t('product')
        },
        {
            value: REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PACKAGE,
            label: t('package')
        },
    ];

    const onAddManyExportBill = (exportBills: any[]) => {
        onSelected(exportBills);
        setDataSelect([])
    }

    useEffect(() => {
        if (data.export_list && data.export_list.length > 0) {
            setDataSelect([...data.export_list])
        }
    }, [data.export_list])

    useEffect(() => {
        filter.reference_subtab = selectType
    }, [selectType])

    return (
        <div className='flex flex-col justify-between'>
            <div className="flex px-6 py-4 justify-between ">
                <span className="font-medium text-llg">{t("bill_export_warehouse")}</span>
                <RadioGroup
                    value={filter.reference_subtab}
                    onChange={(type) => {
                        filter.reference_subtab = type
                        onRefresh()
                    }}
                    data={dataRadioFilterOption}
                    primary
                    disabled={data.export_list && data.export_list.length > 0 ? true : false}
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
                        <ListExportBills />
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
                            <ItemExportBill key={index} item={item} context={MultipleSelectExportBillContext} />
                        ))}
                    </div>
                </Tabs.TabPane>
            </Tabs>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-end items-center h-full w-full space-x-2 px-3  border-t-[1px] border-gray-100'>
                    <ButtonBase label={t('cancel') || ''} size="xs" onClick={() => onCloseModal(false)} />
                    <ButtonBase
                        template='ActionBlueOutline'
                        size='xs'
                        label={t('button_done') || ''}
                        onClick={() => {
                            onCloseModal(false);
                            onAddManyExportBill(dataSelect)
                        }}
                    />
                </div>
            </div>
        </div>
    );
})