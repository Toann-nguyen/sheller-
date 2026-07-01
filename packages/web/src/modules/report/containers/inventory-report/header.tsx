import { InventoryReportContextType } from "core-modules"
import { observer } from "mobx-react"
import moment from "moment"
import { useContext, useState } from "react"
import { useTranslation } from "react-i18next"
import { ButtonAdd, DatePickerCustom, IconBase } from "web-components"

type ButtonAction = "copy" | undefined
interface Iprops {
    context: any
}

export const HeaderInventory = observer(({ context }: Iprops) => {
    const [t,] = useTranslation("inventory-report")
    const { filter, onRefresh, dataGridRef } = useContext(context) as InventoryReportContextType
    const [action, setAction] = useState<ButtonAction>("copy")

    const handleClick = () => {
        if (action == "copy") {
            handleExport()
        }
    }

    const handleExport = () => {
        if (dataGridRef?.current) {
            // Access the onExporting method of the TableInventory component
            dataGridRef.current?.props?.onExporting();

        }
    };

    return <div className='h-[52px] px-3 flex justify-between items-center border-b flex-none border-gray-100'>
        <span className='text-llg text-black font-medium'>{t('header')}</span>

        <div className='flex flex-row space-x-4 items-center'>
            <div className='flex flex-row space-x-4 h-[42px] bg-gray-50 px-3'>
                <div className='flex flex-row items-center space-x-1'>
                    <IconBase icon='detail-3' size={'16px'} />
                    <span className='text-md font-normal'>{t('time')}</span>
                </div>
                <DatePickerCustom
                    onChange={(start, end) => {
                        filter.start_date = start.format('YYYY-MM-DD');
                        filter.end_date = end.format('YYYY-MM-DD');
                        onRefresh();
                    }}
                    startDate={moment(filter.start_date, 'YYYY-MM-DD')}
                    endDate={moment(filter.end_date, 'YYYY-MM-DD')}
                />
            </div>
            <ButtonAdd
                iconLeft={"download-outline"}
                label={t("export_report")!}
                template='ActionBlueOutline'
                menus={[
                    {
                        key: 0,
                        icon: <IconBase icon='excel-outline' size={'14px'} />,
                        label: t("export_report"),
                        onClick: () => {
                            setAction("copy")
                            handleExport()
                        }
                    },
                ]}
                onClick={() => handleClick()}
            />
        </div>
    </div>
})