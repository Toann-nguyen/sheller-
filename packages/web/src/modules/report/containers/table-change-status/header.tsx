import { Dropdown } from "antd";
import { useTableTransitionStateContext } from "core-modules";
import * as ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonAdd, DatePickerCustom, IconBase } from "web-components";

type ButtonAction = "copy" | undefined

export const HeaderTableChangeStatus = observer(() => {
    const { data, onReFresh } = useTableTransitionStateContext()
    const { t, } = useTranslation("table-change-status");
    const [action, setAction] = useState<ButtonAction>("copy")

    const handleClick = () => {
        if (action == "copy") {
            onConfirmExportFile()
        }
    }

    const exportToExcel = async () => {
        const tempData = data.rowData;

        // Create a new workbook
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Sheet1');
        const defindLevelColums: Array<Partial<ExcelJS.Column>> = data.tableheader.map(el => {
            return {
                header: el.short_name,
                key: el.id.toString(),
                with: 10
            }
        })

        worksheet.columns = [
            { header: 'date', key: 'date', width: 20 },
            { header: 'display_type', key: 'display_type', width: 20 },
            ...defindLevelColums
        ];

        // Object.keys(data.rowData).forEach((entry) => {
        //     const rowData = data.rowData[entry];
        //     // headers.slice(1).forEach((header) => {
        //     //     const user = entry.users.find((user) => user.fullname === header);
        //     //     rowData.push(user ? (user.total_leads).toString() : "0");
        //     // });
        //     worksheet.addRow(rowData);
        // });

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

    const dataFilter = [
        {
            key: "created_at",
            label: t("created_at"),
        },
        {
            key: "assign_date",
            label: t("assign_date"),
        },
        {
            key: "level_transition_date",
            label: t("level_transition_date"),
        },
    ]

    return (
        <div className='h-[52px] px-3 flex justify-between items-center border-b flex-none border-gray-100'>
            <span className='text-llg text-black font-medium'>{t('header')}</span>
            <div className='flex flex-row space-x-4 items-center'>
                <div className='flex flex-row space-x-4 h-[42px] bg-gray-50 px-3'>
                    <div className='flex flex-row items-center space-x-1'>
                        <IconBase icon='detail-3' size={'16px'} />
                        <Dropdown
                            trigger={['click']}
                            menu={{
                                onClick: (e) => { data.filter.type = e.key as any },
                                selectedKeys: [String(data.filter.type)],
                                items: dataFilter
                            }}

                        >
                            <div className="cursor-pointer flex flex-row items-center space-x-1">
                                <span className='text-lmd font-medium'>{t(dataFilter.find(item => item.key == data.filter.type)!.label)}</span>
                                <IconBase icon='arrowdown' size={12} color={Colors.blue[600]} />
                            </div>
                        </Dropdown>
                    </div>
                    <DatePickerCustom
                        onChange={(start, end) => {
                            data.filter!.start = start
                            data.filter!.end = end
                            onReFresh()
                        }}
                        startDate={moment(data.filter?.start, 'DD-MM-YYYY')}
                        endDate={moment(data.filter?.end, 'DD-MM-YYYY')}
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
    )
})
