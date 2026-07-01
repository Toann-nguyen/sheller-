
import { Tabs } from 'antd';
import classNames from 'classnames';
import { MultipleSelectImportBillContext, MultipleSelectImportBillProvider, MultipleSelectImportBillType } from 'core-modules';
import { observer } from "mobx-react";
import { useContext, useState } from 'react';
import { useTranslation } from "react-i18next";
import { ButtonBase, IconBase } from 'web-components';
import { ItemImportBill } from './item-import-bill';
import { ListImportBill } from './list-import-bill';
import "./modal-purchase-order.css";

interface IProps {
    onSelect?: (item: any[]) => void
    onCloseModal: (value: boolean) => void
}

export const ModalSelectImportBillAlreadyRefference = observer(({ onSelect, onCloseModal }: IProps) => {
    return (
        <MultipleSelectImportBillProvider>
            <TabModalSelect onSelect={onSelect} onCloseModal={onCloseModal} />
        </MultipleSelectImportBillProvider>
    )
})

const TabModalSelect = observer(({ onSelect, onCloseModal }: IProps) => {
    const { dataSelect, setDataSelect, data } = useContext(MultipleSelectImportBillContext) as MultipleSelectImportBillType;
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [activeIndex, setActiveIndex] = useState<number>(0);
    const handleClose = () => {
        onCloseModal(false)
        setDataSelect([])
    }
    const onSaveSelect = () => {
        onSelect && onSelect(dataSelect)
        setDataSelect([])
        onCloseModal(false)
    }

    return (
        <div className='flex flex-col' onClick={(e) => e.stopPropagation()}>
            <div className="w-full flex justify-between items-center px-4 py-4 border-b">
                <span className="font-medium text-llg">{t("import_list")}</span>
                <button onClick={() => { onCloseModal(false) }}><IconBase icon="close-outline" /></button>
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
                            <span className={classNames('font-normal', { "text-blue-600": activeIndex === 0 })}>{t("all")} ({data.length})</span>
                        </div>
                    }
                    key={String(0)}
                >

                    <div className="h-[477px] overflow-y-auto">
                        <ListImportBill />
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
                            <ItemImportBill item={item} key={index} context={MultipleSelectImportBillContext} />
                        ))}
                    </div>
                </Tabs.TabPane>
            </Tabs>
            <div className='flex justify-end  px-3 py-2.5 space-x-1 border-t'>
                <ButtonBase label={t("cancel")!} template='ActionBase' size="xs" onClick={handleClose} />
                <ButtonBase label={t("complete")!} template="ActionBlue" size="xs" iconLeft="save" onClick={onSaveSelect} />
            </div>
        </div>
    );
})
