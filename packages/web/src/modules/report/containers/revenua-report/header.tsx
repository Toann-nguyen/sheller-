import { Modal } from "antd";
import { isNullOrUndefined } from "core-common";
import { useRevenueReportContext } from "core-modules";
import { REVENUE_REPORT_CHART_VIEW_TYPE } from "core-server";
import * as ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonAdd, DatePickerCustom, IconBase } from "web-components";
import { ModalCopyRevenua } from "./modal-copy/modal-copy";
import { ModalTermsRevenua } from "./modal-terms/modal-terms";

type ButtonAction = "copy" | "explain" | undefined

export const HeaderRevenua = observer(() => {
    const { t, } = useTranslation("revenue-report");
    const { data, onRefresh } = useRevenueReportContext()
    const [isCopy, setIsCopy] = useState<boolean>(false)
    const [isTerms, setIsTerms] = useState<boolean>(false)

    const [action, setAction] = useState<ButtonAction>("copy")

    const handleClick = () => {
        if (action == "copy") {
            onConfirmExportFile()
        }
        if (action == "explain") {
            setIsTerms(true)
        }
    }

    const exportToExcel = async () => {
        const tempData = data.dataRevenueChartGroupByDateTime;

        // Create a new workbook
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Sheet1');
        let headers: string[] = []
        const commonHeaders = [
            t("sl_order"),
            t("money"),
            t("stats3"),
            t("tax"),
            t("fee_reiverie"),
            t("revenue"),
            t("profit")
        ];

        if (data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_TIME ||
            (data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER && data.filter.customer) ||
            (data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER_GROUP && !isNullOrUndefined(data.filter.customer_group_id)) ||
            (data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_USER && data.filter.user_id)) {
            headers = [
                t("date"),
                ...commonHeaders
            ];
        }

        if (data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER && !data.filter.customer) {
            headers = [
                t("customer"),
                ...commonHeaders
            ];
        }

        if (data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_USER && !data.filter.user_id) {
            headers = [
                t("staff"),
                ...commonHeaders
            ];
        }

        if (data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER_GROUP && isNullOrUndefined(data.filter.customer_group_id)) {
            headers = [
                t("customer_group"),
                ...commonHeaders
            ];
        }

        if (data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_PRODUCT) {
            // headers = [
            //     t("sku_code"),
            //     t("product_name"),
            //     t("money"),
            //     t("remoney"),
            //     t("total_money"),
            // ]
        }

        // Add headers (date and user full names)
        worksheet.addRow(headers);

        // Add data to the worksheet
        tempData.forEach((entry) => {
            let rowData: any[] = []
            let commonColums: any[] = [
                entry.order_count,
                entry.product_price_amount,
                entry.total_cost,
                entry.tax_amount,
                entry.shipping_fee_amount,
                entry.total_revenue,
                entry.gross_profit,
            ]

            if (data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_TIME ||
                (data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER && data.filter.customer) ||
                (data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER_GROUP && !isNullOrUndefined(data.filter.customer_group_id)) ||
                (data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_USER && data.filter.user_id)) {
                rowData = [
                    entry.order_date,
                    ...commonColums
                ];
            }

            if (data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER && !data.filter.customer) {
                rowData = [
                    entry.customer_name,
                    ...commonColums
                ];
            }

            if (data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_USER && !data.filter.user_id) {
                rowData = [
                    entry.user_name,
                    ...commonColums
                ];
            }

            if (data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_CUSTOMER_GROUP && isNullOrUndefined(data.filter.customer_group_id)) {
                rowData = [
                    entry.customer_group_name,
                    ...commonColums
                ]
            }

            if (data.swithMode == REVENUE_REPORT_CHART_VIEW_TYPE.BY_PRODUCT) {
                // rowData = [
                //     entry.sku,
                //     entry.product_name,
                //     entry.product_price_amount,
                //     entry.good_price_return,
                //     entry.grand_total,
                // ];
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

    return (
        <div className="w-full">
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
                                onRefresh()
                            }}
                            startDate={moment(data.filter?.start, 'DD-MM-YYYY')}
                            endDate={moment(data.filter?.end, 'DD-MM-YYYY')}
                        />
                    </div>
                    <ButtonAdd
                        menus={[
                            {
                                key: "1",
                                icon: <IconBase icon='excel-outline' size={'14px'} />,
                                label: t("export_report"),
                                onClick: () => {
                                    setAction("copy")
                                    onConfirmExportFile()
                                }
                            },
                            {
                                key: '2',
                                icon: <IconBase icon='request-outline' size={'16px'} />,
                                label: t('explain_terms'),
                                onClick: () => {
                                    setAction("explain")
                                    setIsTerms(true)
                                }
                            },
                        ]}
                        iconLeft={"download-outline"}
                        label={t("export_report")!}
                        template='ActionBlueOutline'
                        onClick={() => handleClick()}
                    />
                </div>
            </div>
            <Modal
                closable={false}
                open={isCopy}
                footer={null}
                onCancel={() => {
                    setIsCopy(false);
                }}
                className='ant-modal-copy'
            >
                <ModalCopyRevenua onCloseModal={(value) => setIsCopy(value)} />
            </Modal>
            <Modal
                width={900}
                closable={false}
                open={isTerms}
                footer={null}
                onCancel={() => {
                    setIsCopy(false);
                }}
                className='ant-modal-terms'
            >
                <ModalTermsRevenua onCloseModal={(value) => setIsTerms(value)} />
            </Modal>
        </div>
    )
})