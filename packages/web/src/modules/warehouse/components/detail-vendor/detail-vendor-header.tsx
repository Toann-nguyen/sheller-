import { StatusWarehouseProcessOrderList } from "core-assets";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonAdd, DatePickerCustom, IconBase } from "web-components";

export const DetailVendorHeader = observer(() => {
    const [t, i18n, ready] = useTranslation('vendor', { keyPrefix: 'detail' });
    // const { filter } = useManagementProcessOrderContext();
    const items = [
        {
            key: StatusWarehouseProcessOrderList.created_at,
            label: t('created_at'),
        },
        {
            key: StatusWarehouseProcessOrderList.payment_date,
            label: t('payment_date'),
        },
    ];

    return (
        <div className="w-full h-12 flex flex-row flex-none items-center justify-between px-3 border-b">
            <div className="flex flex-row space-x-2">
                <span className="text-lg font-medium">{t("title")}</span>
            </div>
            <div className="flex flex-row items-center space-x-3 justify-center">
                <div className='flex flex-row space-x-4 h-[42px] bg-gray-50 px-3'>

                    <div className='flex flex-row items-center space-x-2'>
                        <IconBase icon='detail-3' size={'16px'} />
                        <span className='text-md font-normal'>{t('date_time')}</span>
                    </div>
                    <DatePickerCustom
                    // onChange={(start, end) => {
                    //     filter!.start = start.format('YYYY-MM-DD');
                    //     filter!.end = end.format('YYYY-MM-DD');
                    //     onRefresh();
                    // }}
                    // startDate={moment(filter?.start)}
                    // endDate={moment(filter?.end)}
                    />

                </div>
                <ButtonAdd
                    iconLeft={"edit-outline"}
                    label={t('update') || ''}
                    template='ActionBlueOutline'
                    onClick={() => { 
                        window.alert("Chức năng đang phát triển")
                    }}
                />
            </div>
        </div>
    );
})