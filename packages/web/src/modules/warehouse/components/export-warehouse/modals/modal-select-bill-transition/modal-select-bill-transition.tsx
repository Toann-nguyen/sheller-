
import { Tabs } from 'antd';
import classNames from 'classnames';
import { TransferModel } from 'core-model';
import { MutipleSelectTransferBillConctext, MutipleSelectTransferBillProvider, MutipleSelectTransferBillType } from 'core-modules';
import { observer } from "mobx-react";
import { useContext, useEffect, useState } from 'react';
import { useTranslation } from "react-i18next";
import { ButtonBase } from 'web-components';
import "../styles/modal-select-mutiple-item.css";
import { HeaderTransition } from './header-transition';
import { ItemTransition } from './item-transition';
import { ListTransition } from './list-transition';
interface IProps {
    trasnitTionType?: number
    onSelect?: (item: TransferModel[]) => void
    onCloseModal: (value: boolean) => void
}

export const ModalSelectBillTransition = observer(({ onSelect, onCloseModal, trasnitTionType, }: IProps) => {
    return (
        <MutipleSelectTransferBillProvider>
            <TabModalSelect onSelect={onSelect} onCloseModal={onCloseModal} trasnitTionType={trasnitTionType} />
        </MutipleSelectTransferBillProvider>
    )
})

const TabModalSelect = observer(({ onSelect, onCloseModal, trasnitTionType }: IProps) => {
    const { dataSelect, setDataSelect, onRefresh, filter, data } = useContext(MutipleSelectTransferBillConctext) as MutipleSelectTransferBillType;
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'modal_transfer' });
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
        filter.reason_type = trasnitTionType
    }, [trasnitTionType])
    return (
        <div className='flex flex-col'>
            <HeaderTransition onCloseModal={handleClose} />
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: 0, paddingInline: 8, paddingBottom: 0, height: 28 }}
                onChange={(index) => setActiveIndex(Number(index))}
                tabBarGutter={0}
            >
                <Tabs.TabPane
                    tab={
                        <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 rounded border-blue-600": activeIndex === 0 })}>
                            <span className={classNames('font-normal', { "text-blue-600": activeIndex === 0 })}>{t("tab_all")} ({data.length})</span>
                        </div>
                    }
                    key={String(0)}
                >

                    <div className="h-[477px] overflow-y-auto">
                        <ListTransition />
                    </div>


                </Tabs.TabPane>
                <Tabs.TabPane
                    tab={
                        <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 rounded border-blue-600": activeIndex === 1 })}>
                            <span className={classNames('font-normal', { "text-blue-600": activeIndex === 1 })}>{t("tab_choosed")} ({dataSelect.length}) </span>
                        </div>
                    }
                    key={String(1)}
                >
                    <div className="h-[477px] flex flex-col overflow-y-auto">
                        {dataSelect.map((item, index) => (
                            <ItemTransition item={item} key={index} context={MutipleSelectTransferBillConctext} />
                        ))}
                    </div>
                </Tabs.TabPane>
            </Tabs>
            <div className='flex justify-end  px-3 py-2.5 space-x-1 border-t'>
                <ButtonBase label={t("submit_cancel")!} template='ActionBase' size="xs" onClick={handleClose} />
                <ButtonBase label={t("submit_success")!} template="ActionBlue" size="xs" iconLeft="save" onClick={onSaveSelect} />
            </div>
        </div>
    );
})
