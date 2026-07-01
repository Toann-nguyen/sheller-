
import { Tabs } from 'antd';
import classNames from 'classnames';
import { MultipleSelectProductContext, MultipleSelectProductProvider, MultipleSelectProductType } from 'core-modules';
import { IProduct } from 'core-server';
import { observer } from "mobx-react";
import { useContext, useState } from 'react';
import { useTranslation } from "react-i18next";
import { ButtonBase } from 'web-components';
import "../styles/modal-select-mutiple-item.css";
import { ListProductSelect } from './list-product-select';
import { ProductItemSelect } from './product-item-select';

interface IProps {
    onSelect?: (item: IProduct[]) => void;
    onCloseModal: (value: boolean) => void;
    warehouseId?: number;
}

export const SelectProductsQuick = observer(({ onSelect, onCloseModal, warehouseId }: IProps) => {
    return (
        <MultipleSelectProductProvider>
            <TabModalSelect onSelect={onSelect} onCloseModal={onCloseModal} warehouseId={warehouseId} />
        </MultipleSelectProductProvider>
    )
})

const TabModalSelect = observer(({ onSelect, onCloseModal, warehouseId }: IProps) => {
    const { dataSelect, setDataSelect, onRefresh, filter, data } = useContext(MultipleSelectProductContext) as MultipleSelectProductType;
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [activeIndex, setActiveIndex] = useState<number>(0);
    const handleClose = () => {
        onCloseModal(false)

    }
    const onSaveSelect = () => {
        onSelect && onSelect(dataSelect)
        onCloseModal(false)
        setDataSelect([])
    }

    return (
        <div className='flex flex-col' onClick={(e) => e.stopPropagation()}>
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
                    <div className="w-full">
                        <ListProductSelect warehouseId={warehouseId} />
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
                            <ProductItemSelect item={item} key={index} />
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
