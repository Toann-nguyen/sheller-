import { useManagementFollowKPISaleContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonAdd, IconBase } from "web-components";

type ButtonAction = "copy" | undefined

export const FollowKPISaleHeader = observer(() => {
    const [t] = useTranslation("kpi", { keyPrefix: "follow_kpi" });
    const { filter, onRefresh } = useManagementFollowKPISaleContext()
    const [action, setAction] = useState<ButtonAction>("copy");

    // const handleClick = () => {
    //     if (action == "copy") {
    //         onConfirmExportFile()
    //     }
    // }

    // const exportToExcel = async () => {
    //     const tempData = data.getDataGroupByDateTime;

    //     // Create a new workbook
    //     const workbook = new ExcelJS.Workbook();
    //     const worksheet = workbook.addWorksheet('Sheet1');

    //     // Add headers (date and user full names)
    //     if (data.swithViewMode == CONTACT_CARE_CHART_VIEWMODE_TYPE.LEAD_COUNT) {
    //         const headers = [t("date"), ...tempData[0].users.map((user) => user.fullname)];
    //         worksheet.addRow(headers);

    //         // Add data to the worksheet
    //         tempData.forEach((entry) => {
    //             const rowData = [entry.report_date];
    //             headers.slice(1).forEach((header) => {
    //                 const user = entry.users.find((user) => user.fullname === header);
    //                 rowData.push(user ? (user.total_leads).toString() : "0");
    //             });
    //             worksheet.addRow(rowData);
    //         });
    //     }
    //     if (data.swithViewMode == CONTACT_CARE_CHART_VIEWMODE_TYPE.CALL_COUNT) {
    //         const headers = [
    //             t("date"),
    //             t("real_minutes"),
    //             t("reply"),
    //             t("no_reply"),
    //             t("err"),
    //             t("total_call"),
    //         ];
    //         worksheet.addRow(headers);

    //         // Add data to the worksheet
    //         tempData.forEach((entry) => {
    //             const rowData = [
    //                 entry.report_date,
    //                 entry.total_duration_minutes,
    //                 entry.answered_calls,
    //                 entry.unanswered_calls,
    //                 entry.error_calls,
    //                 entry.total_calls,
    //             ];
    //             worksheet.addRow(rowData);
    //         });
    //     }

    //     // Add workbook properties
    //     // workbook.creator = sessionStore.username as string;
    //     workbook.created = new Date();
    //     workbook.modified = new Date();
    //     workbook.title = t("header");

    //     // Save the workbook to a blob
    //     const blob = await workbook.xlsx.writeBuffer();

    //     // Save the blob as a file using file-saver
    //     saveAs(new Blob([blob], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8' }), `${t("header")}.${moment().format("DD-MM-YY")}.xlsx`);
    // };


    // const onConfirmExportFile = async () => {
    //     try {
    //         exportToExcel()
    //     } catch (error) {

    //     }
    // }


    return (
        <div className="flex flex-col">
            <div className='h-[52px] px-3 flex justify-between items-center border-b flex-none border-gray-100'>
                <span className='text-llg text-black font-medium'>{t('title')}</span>
                <div className='flex flex-row space-x-4 items-center'>
                    {/* <div className='flex flex-row space-x-4 h-[42px] bg-gray-50 px-3'>
                        <div className='flex flex-row items-center space-x-1'>
                            <IconBase icon='detail-3' size={'16px'} />
                            <span className='text-md font-normal'>{t('time')}</span>
                        </div>
                        <DatePickerCustom
                            onChange={(start, end) => {
                                filter!.start = moment(start).format('YYYY-MM-DD');
                                filter!.end = moment(end).format('YYYY-MM-DD');
                                onRefresh();
                            }}
                            format="DD/MM/YYYY"
                            startDate={moment(filter?.start)}
                            endDate={moment(filter?.end)}
                        />
                    </div> */}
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
                                    // setAction("copy")
                                    // onConfirmExportFile()
                                }
                            },
                        ]}
                        onClick={() => { }}
                    />
                </div>
            </div>
        </div>
    )
})