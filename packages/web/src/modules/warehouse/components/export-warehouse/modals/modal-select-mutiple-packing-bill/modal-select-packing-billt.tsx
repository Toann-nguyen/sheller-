
import { Tabs } from 'antd';
import classNames from 'classnames';
import { MutipleSelectPackingBillForExportConctext, MutipleSelectPackingBillForExportProvider, MutipleSelectPackingBillForExportType } from 'core-modules';
import { observer } from "mobx-react";
import { useContext, useEffect, useState } from 'react';
import { useTranslation } from "react-i18next";
import { ButtonBase } from 'web-components';
import "../styles/modal-select-mutiple-item.css";
import { HeaderPackingBillSelect } from './header-packing-bill';
import { ItemPackingBillSelect } from './item-packing_bill';
import { ListPackingBillSelect } from './list-packing-bill';

interface IProps {
    onSelect?: (item: any[]) => void
    onCloseModal: (value: boolean) => void
    packingType: number
}

export const ModalSelectPackingBillForExport = observer(({ onSelect, onCloseModal, packingType }: IProps) => {
    return (
        <MutipleSelectPackingBillForExportProvider>
            <TabModalSelect onSelect={onSelect} onCloseModal={onCloseModal} packingType={packingType} />
        </MutipleSelectPackingBillForExportProvider>
    )
})

const TabModalSelect = observer(({ onSelect, onCloseModal, packingType }: IProps) => {
    const { dataSelect, setDataSelect, onRefresh, filter, data } = useContext(MutipleSelectPackingBillForExportConctext) as MutipleSelectPackingBillForExportType;
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const [activeIndex, setActiveIndex] = useState<number>(0);
    const handleClose = () => {
        onCloseModal(false)
    }
    const onSaveSelect = () => {
        onSelect && onSelect(dataSelect)
        onCloseModal(false)
        setDataSelect([])
    }
    useEffect(() => {
        filter.reason_type = packingType
    }, [packingType])

    return (
        <div className='flex flex-col' onClick={(e) => e.stopPropagation()}>
            <HeaderPackingBillSelect onCloseModal={handleClose} />
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: 0, paddingInline: 8, paddingBottom: 0, height: 28 }}
                onChange={(index) => setActiveIndex(Number(index))}
                tabBarGutter={0}
            >
                <Tabs.TabPane
                    tab={
                        <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 rounded border-blue-600": activeIndex === 0 })}>
                            <span className={classNames('font-normal', { "text-blue-600": activeIndex === 0 })}>{t("all")} ({data.length})</span>
                        </div>
                    }
                    key={String(0)}
                >
                    <div className="h-[477px] overflow-y-auto">
                        <ListPackingBillSelect />
                    </div>
                </Tabs.TabPane>
                <Tabs.TabPane
                    tab={
                        <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 rounded border-blue-600": activeIndex === 1 })}>
                            <span className={classNames('font-normal', { "text-blue-600": activeIndex === 1 })}>{t("selected")} ({dataSelect.length}) </span>
                        </div>
                    }
                    key={String(1)}
                >
                    <div className="h-[477px] flex flex-col overflow-y-auto">
                        {dataSelect.map((item, index) => (
                            <ItemPackingBillSelect item={item} key={index} context={MutipleSelectPackingBillForExportConctext} />
                        ))}
                    </div>
                </Tabs.TabPane>
            </Tabs>
            <div className='flex justify-end  px-3 py-2.5 space-x-1 border-t'>
                <ButtonBase label={t("reject")!} template='ActionBase' size="xs" onClick={handleClose} />
                <ButtonBase label={t("complete")!} template="ActionBlue" size="xs" iconLeft="save" onClick={onSaveSelect} />
            </div>
        </div>
    );
})
