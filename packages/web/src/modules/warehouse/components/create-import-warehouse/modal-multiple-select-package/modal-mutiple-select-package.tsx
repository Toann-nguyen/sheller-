import { Tabs } from "antd";
import classNames from "classnames";
import { MultipleSelectPackageContext, MultipleSelectPackageTransportContext, MultipleSelectPackageTransportType, useCreateImportWarehousesContext } from "core-modules";
import { PackageWarehouseModelExtend } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, DatePickerCustom, IconBase } from "web-components";
import { ItemPackageSelect } from "./item-package-select";
import { ListPackagerForMultipleSelect } from "./list-package";
import "./modal-mutiple-select-package.css";

interface IProps {
    onCloseModal: (value: boolean) => void;
    onSelect?: (item: PackageWarehouseModelExtend[]) => void;
}

export const ModalMutipleSelectPackage = observer(({ onCloseModal, onSelect }: IProps) => {
    const { dataSelect, setDataSelect, onRefresh, filter } = useContext(MultipleSelectPackageTransportContext) as MultipleSelectPackageTransportType;
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateImportWarehousesContext();
    const [activeIndex, setActiveIndex] = useState<number>(0);
    const onMultipleSelectPackage = (packages: PackageWarehouseModelExtend[]) => {
        onSelect && onSelect(packages)
        onClose()
    }

    const onClose = () => {
        setDataSelect([])
        onCloseModal(false);
    }

    console.log(data.tramsport_code_list, "lí")
    console.log(data.package_list, "lí")

    return (
        <div className='flex flex-col justify-between'>
            <div className="flex px-4 py-4 justify-between border-b">
                <span className="font-medium text-llg">{t("package_")}</span>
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
                    <button onClick={() => { onClose() }}><IconBase icon="close-outline" /></button>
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
                        <ListPackagerForMultipleSelect />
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
                            <ItemPackageSelect key={index} item={item} context={MultipleSelectPackageContext} />
                        ))}
                    </div>
                </Tabs.TabPane>
            </Tabs>

            <div className='flex flex-row justify-end items-center h-full w-full space-x-2 px-3  border-t-[1px] border-gray-100'>
                <ButtonBase label={t('button_cancel') || ''} onClick={() => onClose()} />
                <ButtonBase
                    template='ActionBlueOutline'
                    size='xs'
                    label={t('button_done') || ''}
                    onClick={() => {
                        onMultipleSelectPackage(dataSelect)
                    }}
                />
            </div>
        </div>
    )
})