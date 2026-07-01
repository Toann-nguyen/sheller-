import { useSaleReportContext } from "core-modules";
import { SALE_REPORT_CHART_VIEW_TYPE } from "core-server";
import * as ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonAdd, DatePickerCustom, IconBase } from "web-components";


type ButtonAction = "copy" | undefined

export const HeaderSaleReport = observer(() => {
    const { data, onRefresh } = useSaleReportContext()
    const { t, } = useTranslation("sale-report");
    const [action, setAction] = useState<ButtonAction>("copy")


    const handleClick = () => {
        if (action == "copy") {
            onConfirmExportFile()
        }
    }

    const exportToExcel = async () => {
        let tempData: any = [];
        if (data.switchNde == SALE_REPORT_CHART_VIEW_TYPE.BY_PRODUCT) {
            tempData = data.dataReporProduct
        }
        if (data.switchNde == SALE_REPORT_CHART_VIEW_TYPE.BY_USER) {
            tempData = data.dataReporProduct
        }
        if (data.switchNde == SALE_REPORT_CHART_VIEW_TYPE.BY_TIME || data.switchNde == SALE_REPORT_CHART_VIEW_TYPE.BY_ORDER) {
            tempData = data.dataReportTime
        }

        // Create a new workbook
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Sheet1');
        let headers = []

        if (data.switchNde == SALE_REPORT_CHART_VIEW_TYPE.BY_PRODUCT) {
            headers = [
                t("product_sku"),
                t("product_name"),
                t("product_counting_unit_name"),
                t("sl_bill"),
                t("total_value"),
                t("product_tax_amount"),
                t("grand_total_product"),
            ]
        }
        if (data.switchNde == SALE_REPORT_CHART_VIEW_TYPE.BY_USER) {
            headers = [
                t("product_sku"),
                t("product_name"),
                t("product_counting_unit_name"),
                t("sl_bill"),
                t("total_value"),
                t("product_tax_amount"),
                t("grand_total_product"),
            ]
        }
        if (data.switchNde == SALE_REPORT_CHART_VIEW_TYPE.BY_TIME || data.switchNde == SALE_REPORT_CHART_VIEW_TYPE.BY_ORDER) {
            headers = [
                t("code"),
                t("import_at"),
                t("vendor_name"),
                t("import_amount"),
                t("discount_amount"),
                t("total_value"),
                t("product_tax_amount"),
                t("grand_total_product"),
            ]
        }

        // Add headers (date and user full names)
        worksheet.addRow(headers);

        // Add data to the worksheet
        tempData?.forEach((entry) => {
            let firstDataColumn: string = entry.date
            let rowData: any[] = []

            if (data.switchNde == SALE_REPORT_CHART_VIEW_TYPE.BY_ORDER || data.switchNde == SALE_REPORT_CHART_VIEW_TYPE.BY_TIME) {

                rowData = [
                    entry.code,
                    entry.import_at,
                    entry.vendor_name,
                    entry.import_amount,
                    entry.discount_amount,
                    entry.total_amount_before_tax,
                    entry.tax_amount,
                    entry.total_amount_after_tax,
                ];
            }

            if (data.switchNde == SALE_REPORT_CHART_VIEW_TYPE.BY_PRODUCT) {
                rowData = [
                    entry.product_sku,
                    entry.product_name,
                    entry.product_counting_unit_name,
                    entry.product_qty_total,
                    entry.total_value,
                    entry.product_tax_amount,
                    entry.grand_total_product,
                ];
            }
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
                        console.log(start, end, "end")
                        data.start = moment(start).format('YYYY-MM-DD')
                        data.end = moment(end).format('YYYY-MM-DD')
                        onRefresh()
                    }}
                    startDate={moment(data.start, 'YYYY-MM-DD')}
                    endDate={moment(data.end, 'YYYY-MM-DD')}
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