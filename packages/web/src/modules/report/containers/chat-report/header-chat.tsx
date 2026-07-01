import { useChatReportContext } from "core-modules";
import * as ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonAdd, DatePickerCustom, IconBase } from "web-components";
import { DropdownSelectDatetimeType, DropdownSelectEmployee } from "web-container";

type ButtonAction = "copy" | undefined

export const HeaderChat = observer(() => {
    const { data, onRefresh } = useChatReportContext()
    const { t, } = useTranslation("chat-report");
    const [action, setAction] = useState<ButtonAction>("copy")

    const handleClick = () => {
        if (action == "copy") {
            onConfirmExportFile()
        }
    }

    const exportToExcel = async () => {
        const tempData = data.getDataChatContactGroupByDatetime;

        // Create a new workbook
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Sheet1');

        // Add headers (date and user full names)
        const headers = [
            t("date"),
            t("sl_minutes"),
            t("sl_contact_care"),
        ];
        worksheet.addRow(headers);

        // Add data to the worksheet
        tempData.forEach((entry) => {
            const rowData = [entry.report_date, entry.total_time, entry.total_contacts];
            worksheet.addRow(rowData);
        });

        // Add workbook properties
        workbook.created = new Date();
        workbook.modified = new Date();
        workbook.title = t("header");

        // Save the workbook to a blob
        const blob = await workbook.xlsx.writeBuffer();

        // Save the blob as a file using file-saver
        saveAs(new Blob([blob], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8' }), `${t("header")}.${moment().format("DD-MM-YY")}.xlsx`);
    };


    const onConfirmExportFile = async () => {
        try {
            exportToExcel()
        } catch (error) {

        }
    }

    return <div className="flex flex-col">
        <div className='h-[52px] px-3 flex justify-between items-center border-b flex-none border-gray-100'>
            <span className='text-llg text-black font-medium'>{t('header')}</span>
            <div className='flex flex-row space-x-4 items-center'>
                <div className='flex flex-row space-x-4 h-[42px] bg-gray-50 px-3'>
                    <div className='flex flex-row items-center space-x-1'>
                        <IconBase icon='detail-3' size={'16px'} />
                        <span className='text-md font-normal'>{t('time')}</span>
                    </div>
                    <DatePickerCustom
                        onChange={(start, end) => {
                            data.filter!.start = start;
                            data.filter!.end = end;
                            onRefresh();
                        }}
                        format="DD/MM/YYYY"
                        startDate={data.filter?.start}
                        endDate={data.filter?.end}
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
                                onConfirmExportFile()
                            }
                        },
                    ]}
                    onClick={() => handleClick()}
                />
            </div>
        </div>
        <div className='flex flex-row space-x-[10px] w-full px-3 pt-2 justify-between'>
            <DropdownSelectEmployee
                onSelect={(user) => {
                    data.filter!.userId = user.id
                    onRefresh();
                }}
                userId={data.filter?.userId}
                clear={() => {
                    data.filter!.userId = undefined
                    onRefresh();
                }}
            />
            <DropdownSelectDatetimeType
                type={data.dateTimeType}
                onSelectTypeFilter={type => data.dateTimeType = type}
            />
        </div>
    </div>
})