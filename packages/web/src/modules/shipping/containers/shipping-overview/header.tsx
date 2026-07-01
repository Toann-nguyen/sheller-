import { Dropdown } from "antd";
import { useShippingOverViewContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, DatePickerCustom, IconBase } from "web-components";
import { ListWarehouseSelect } from "./list-owarehouse";

export const HeaderShippingOverview = observer(() => {
    const { t, i18n, ready } = useTranslation("shipping", { keyPrefix: "shipping_overview" })
    const { dataOverView } = useShippingOverViewContext()
    const [openSelectWarehouse, setOpenWarehouse] = useState<boolean>(false);
    return (
        <div className="flex sticky top-0 bg-white justify-between w-full px-3 py-3 border-b">
            <div className="font-medium flex items-center">
                <span className="text-llg">{t("warehouse")}: </span>
                <Dropdown
                    dropdownRender={()=>
                        <ListWarehouseSelect
                            activeId={dataOverView.warehouseSelect?.id}
                            setOpenWarehouse={setOpenWarehouse}
                        />
                    }
                    open={openSelectWarehouse}
                    placement='bottomLeft'
                    trigger={['click']}
                    arrow={{ pointAtCenter: true }}
                    onOpenChange={(value) => setOpenWarehouse(value)}
                >
                    <div className='flex flex-row items-center space-x-1 relative'>
                        <ButtonBase
                            label={dataOverView.warehouseSelect?.name || t('all_warehosue')!}
                            iconLeft={dataOverView.warehouseSelect?.id ? "database" : 'contactstore-outline'}
                            iconRight='arrowdown'
                            size='small'
                            template='ActionBase'
                            onClick={() => { setOpenWarehouse(!openSelectWarehouse) }}
                        />
                    </div>
                </Dropdown>
            </div>
            <div className='flex flex-row space-x-4 h-[42px] bg-gray-50 px-3'>
                <div className='flex flex-row items-center space-x-1'>
                    <IconBase icon='detail-3' size={'16px'} />
                    <span className='text-md font-normal'>{t('time')}</span>
                </div>
                <DatePickerCustom
                    onChange={(start, end) => {
                        dataOverView!.start_date = start.format('YYYY-MM-DD');
                        dataOverView!.end_date = end.format('YYYY-MM-DD');
                    }}
                    startDate={moment(dataOverView!.start_date, 'YYYY-MM-DD')}
                    endDate={moment(dataOverView!.end_date, 'YYYY-MM-DD')}
                />
            </div>
        </div>
    )
})
