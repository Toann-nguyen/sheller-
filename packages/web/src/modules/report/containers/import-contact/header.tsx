import { useImportContactReportContext } from "core-modules";
import * as ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonAdd, DatePickerCustom, IconBase } from "web-components";

type ButtonAction = "copy" | undefined

export const HeaderImportContact = observer(() => {
    const { data } = useImportContactReportContext()
    const [action, setAction] = useState<ButtonAction>("copy")

    const handleClick = () => {
        if (action == "copy") {
            onConfirmExportFile()
        }
    }

    const exportToExcel = async () => {
        const tempData = data.getDataImportContactGroupByDatetime;

        // Create a new workbook
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Sheet1');

        // Add headers (date and user full names)
        const headers = [
            t("date"),
            t("import_times"),
            t("contact_import_quantities"),
            t("contact_quantity_duplicate"),
        ];
        worksheet.addRow(headers);

        // Add data to the worksheet
        tempData.forEach((entry) => {
            const rowData = [
                entry.import_date,
                entry.lead_import_count,
                entry.lead_import_time,
                entry.lead_import_duplicate,
            ];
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

    const { t, } = useTranslation("import-contact-report");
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
                        data.filter!.start = start.format('YYYY-MM-DD');
                        data.filter!.end = end.format('YYYY-MM-DD');
                    }}
                    startDate={moment(data.filter?.start)}
                    endDate={moment(data.filter?.end)}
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
})