import classNames from "classnames";
import { currencyFormat } from "core-common";
import { REASON_EXPORT_TYPE } from "core-model";
import { useInventoryReportContext } from "core-modules";
import { DataGrid } from "devextreme-react";
import { Column, DataGridTypes, Grouping, LoadPanel, Scrolling, Summary, TotalItem } from "devextreme-react/cjs/data-grid";
import { exportDataGrid } from "devextreme/excel_exporter";
import { Workbook } from "exceljs";
import { saveAs } from 'file-saver';
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ItemAmountBegin } from "../../components/inventory-report/item-amount-begin";
import { ItemAmountEnd } from "../../components/inventory-report/item-amount-end";
import { ItemExportAmount } from "../../components/inventory-report/item-export-amount";
import { ItemExportQuantity } from "../../components/inventory-report/item-export-quantity";
import { ItemImportAmount } from "../../components/inventory-report/item-import-amount";
import { ItemImportDefault } from "../../components/inventory-report/item-import-default";
import { ItemImportOther } from "../../components/inventory-report/item-import-other";
import { ItemImportPacking } from "../../components/inventory-report/item-import-packing";
import { ItemImportRollback } from "../../components/inventory-report/item-import-rollback";
import { ItemImportTransfer } from "../../components/inventory-report/item-import-transfer";
import { ItemQuantityBegin } from "../../components/inventory-report/item-quantity-begin";
import { ItemQuantityEnd } from "../../components/inventory-report/item-quantity-end";
import './datagrid-header.css';

export const TableInventory = observer(() => {
    const { t, } = useTranslation("inventory-report");
    const context = useInventoryReportContext();

    const onExporting = (e: DataGridTypes.ExportingEvent) => {
        const workbook = new Workbook();
        const worksheet = workbook.addWorksheet('Main sheet');

        exportDataGrid({
            component: context.dataGridRef?.current?.instance,
            worksheet,
            autoFilterEnabled: true,
            customizeCell: ({ gridCell, excelCell }) => {
                if (gridCell?.rowType === 'data') {
                    console.log("gridCell", gridCell, gridCell?.value)
                    if (gridCell?.column?.dataField === 'product_id') {
                        excelCell.value = {
                            text: `${gridCell?.value?.name} \n sku: ${gridCell?.value?.sku}  \n barcode: ${gridCell?.value?.barcode}  \n ${t("category")}: ${gridCell?.value?.categories[0].name}, ${gridCell?.value?.categories[1].name} `, hyperlink: gridCell.value
                        };
                        excelCell.alignment = { wrapText: true };

                    }
                }
            }
        }).then(() => {
            workbook.xlsx.writeBuffer().then((buffer) => {
                saveAs(new Blob([buffer], { type: 'application/octet-stream' }), `${t("header")}.${moment().format("DD-MM-YY")}.xlsx`);
            });
        });
    };

    const ProductDetailCustom = (cellData: DataGridTypes.ColumnCellTemplateData) => {
        return (
            <div className="flex flex-col w-full h-full py-2 px-3 space-y-2 justify-start items-start"
            >
                <span className="font-semibold text-lmd">{cellData.data?.name}</span>
                <div className="flex flex-col spaec-x-1 justify-start items-start">
                    <span className="text-lxs">SKU: {cellData.data?.sku}</span>
                    <span className="text-lxs">{t("barcode")}: {cellData.data?.barcode}</span>
                    {/* <div className="flex flex-row space-x-1 mt-1">
                        <div className="flex flex-row space-x-1">
                            <IconBase
                                icon="tag-outline" size={14}
                            />
                            <span className="text-lxs">{t("category")}:</span>
                        </div>
                        <div className="flex flex-row space-x-1">
                            {cellData.displayValue?.categories?.map((item, index) =>
                                <div key={index} className="flex flex-rơw text-lxs space-x-1">
                                    <span>{index == 0 ? "" : "&"}</span>
                                    <span>{item.name}</span>
                                </div>
                            )}
                        </div>
                    </div> */}
                </div>
            </div>
        )
    }

    const exportFormats = ['pdf'];

    return (
        <DataGrid
            id="dataGridContainer"
            ref={context.dataGridRef}
            className="w-full h-full inventory-report-header"
            dataSource={context.data}
            height={"100%"}
            width={"100%"}
            columnAutoWidth={true}
            allowColumnReordering={false}
            sorting={{ mode: "none" }}
            showBorders={true}
            onExporting={onExporting}
            allowColumnResizing={true}
        >
            {/* <Export enabled={true} formats={exportFormats} allowExportSelectedData={true} /> */}
            <LoadPanel enabled={context.loading} />
            {/* <LoadIndicator /> */}
            <Scrolling mode="virtual" />
            <Grouping
                autoExpandAll={false}
            />
            <Summary>
                <TotalItem
                    alignment="right"
                    cssClass="px-3"
                    column="beginning_inventory_value"
                    summaryType="count"
                    customizeText={(value) => { return currencyFormat(context.beginPeriodAmount) }}
                />
                <TotalItem
                    column="end_inventory_value"
                    alignment="right"
                    cssClass="px-3"
                    customizeText={(value) => { return currencyFormat(context.endPeriodAmount) }}
                />
                <TotalItem
                    column="import_grand_total"
                    alignment="right"
                    cssClass="px-3"
                    customizeText={(value) => { return currencyFormat(context.importInPeriodAmount) }}
                />
                <TotalItem
                    column="export_grand_total"
                    alignment="right"
                    cssClass="px-3"
                    customizeText={(value) => { return currencyFormat(context.exportInPeriodAmount) }}
                />
            </Summary>
            <Column
                // fixed
                fixedPosition="left"
                dataField="product_id"
                width={300}
                alignment="left"
                cellRender={ProductDetailCustom}
                headerCellRender={() =>
                    <div className="w-full h-[60px] px-3 flex flex-row items-center justify-start">
                        <span className="text-lmd font-medium">{t("product")}</span>
                    </div>
                }
            />
            <Column
                dataField="counting_unit_name"
                width={150}
                alignment="center"
                headerCellRender={() =>
                    <div className="w-full h-[60px] px-3 flex items-center justify-center">
                        <span className="text-lmd text-center font-medium">{t("unit")}</span>
                    </div>
                }
                cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) => {
                    return <div className="">
                        {cellData.data?.counting_units?.map((item, index) =>
                            <div className={classNames("h-8 flex flex-row items-center justify-center px-3", {
                                "border-b": cellData.data?.counting_units.length - 1 !== index
                            })}>
                                <span>{item.name}</span>
                            </div>
                        )}
                    </div>
                }}
            />
            <Column
                alignment="center"
                headerCellRender={() =>
                    <div className="w-full flex px-3 items-center justify-center">
                        <span className="text-lmd text-center font-medium">{t("inventory_ending_begin")}</span>
                    </div>
                }
            >
                <Column
                    dataField="beginning_inventory_quantity"
                    format="fixedPoint"
                    width={150}
                    alignment="center"
                    headerCellRender={() =>
                        <div className="w-full px-3 flex items-center justify-center">
                            <span className="text-lmd text-center font-medium">{t("quantity")}</span>
                        </div>
                    }
                    cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) => {
                        return <ItemQuantityBegin cellData={cellData} />
                    }}
                />
                <Column
                    dataField="beginning_inventory_value"
                    format="fixedPoint"
                    width={150}
                    alignment="center"
                    headerCellRender={() =>
                        <div className="w-full px-3 flex items-center justify-center">
                            <span className="text-lmd text-center font-medium">{t("value")}</span>
                        </div>
                    }
                    cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) =>
                        <ItemAmountBegin cellData={cellData} />
                    }
                />
            </Column>
            < Column
                alignment="center"
                headerCellRender={() =>
                    <div className="w-full flex px-3 items-center justify-center">
                        <span className="text-lmd text-center font-medium">{t("inventory_ending_period")}</span>
                    </div>
                }
            >
                <Column
                    dataField="end_inventory_quantity"
                    format="fixedPoint"
                    width={150}
                    alignment="center"
                    headerCellRender={() =>
                        <div className="w-full px-3 flex items-center justify-center">
                            <span className="text-lmd text-center font-medium">{t("quantity")}</span>
                        </div>
                    }
                    cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) =>
                        <ItemQuantityEnd cellData={cellData} />
                    }
                />
                <Column
                    dataField="end_inventory_value"
                    format="fixedPoint"
                    width={150}
                    alignment="center"
                    headerCellRender={() =>
                        <div className="w-full px-3 flex items-center justify-center">
                            <span className="text-lmd text-center font-medium">{t("value")}</span>
                        </div>
                    }
                    cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) =>
                        <ItemAmountEnd cellData={cellData} />
                    }
                />
            </Column>
            <Column
                alignment="center"
                headerCellRender={() =>
                    <div className="w-full flex-none flex px-3 items-center justify-center">
                        <span className="text-lmd text-center font-medium">{t("import_in_period")}</span>
                    </div>
                }
            >
                <Column
                    dataField="import_packing_in_period"
                    format="fixedPoint"
                    width={150}
                    alignment="center"
                    headerCellRender={() =>
                        <div className="w-full flex px-3 flex-none items-center justify-center">
                            <span className="text-lmd text-center font-medium">{t("default")}</span>
                        </div>
                    }
                    cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) =>
                        <ItemImportDefault cellData={cellData} />
                    }

                />
                <Column
                    dataField="import_item_rotation_in_period"
                    format="fixedPoint"
                    width={150}
                    alignment="center"
                    headerCellRender={() =>
                        <div className="w-full flex items-center px-3 justify-center">
                            <span className="text-lmd text-center font-medium">{t("rotation")}</span>
                        </div>
                    }
                    cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) =>
                        <ItemImportTransfer cellData={cellData} />
                    }
                />
                <Column
                    dataField="import_rollback_in_period"
                    format="fixedPoint"
                    width={150}
                    alignment="center"
                    headerCellRender={() =>
                        <div className="w-full flex items-center flex-none px-3 justify-center">
                            <span className="text-lmd text-center font-medium">{t("rollback")}</span>
                        </div>
                    }
                    cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) =>
                        <ItemImportRollback cellData={cellData} />
                    }
                />
                <Column
                    dataField="import_packing_in_period"
                    format="fixedPoint"
                    width={150}

                    alignment="center"
                    headerCellRender={() =>
                        <div className="w-full flex items-center px-3 justify-center">
                            <span className="text-lmd text-center font-medium">{t("packing")}</span>
                        </div>
                    }
                    cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) =>
                        <ItemImportPacking cellData={cellData} />
                    }
                />
                <Column
                    dataField="import_other_in_period"
                    format="fixedPoint"
                    width={150}
                    alignment="center"
                    headerCellRender={() =>
                        <div className="w-full flex items-center px-3 justify-center">
                            <span className="text-lmd text-center font-medium">{t("other")}</span>
                        </div>
                    }
                    cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) =>
                        <ItemImportOther cellData={cellData} />
                    }
                />
            </Column>
            <Column
                dataField="import_grand_total"
                format="fixedPoint"
                width={150}

                alignment="center"
                headerCellRender={() =>
                    <div className="w-full flex items-center px-3 justify-center">
                        <span className="text-lmd text-center font-medium">{t("total_import_value")}</span>
                    </div>
                }
                cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) =>
                    <ItemImportAmount cellData={cellData} />
                }
            />
            <Column
                alignment="center"
                headerCellRender={() =>
                    <div className="w-full flex items-center px-3 justify-center">
                        <span className="text-lmd text-center font-medium">{t("export_in_period")}</span>
                    </div>
                }
            >
                <Column
                    dataField="export_for_customer_in_period"
                    format="fixedPoint"
                    width={170}
                    alignment="center"
                    headerCellRender={() =>
                        <div className="w-full flex items-center px-3 justify-center">
                            <span className="text-lmd text-center font-medium">{t("ship_to_customer_or_partner")}</span>
                        </div>
                    }
                    cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) =>
                        <ItemExportQuantity cellData={cellData} type={REASON_EXPORT_TYPE.REASON_TYPE_CUSTOMER} />
                    }
                />
                <Column
                    dataField="export_for_rotation_in_period"
                    format="fixedPoint"
                    width={150}

                    alignment="center"
                    headerCellRender={() =>
                        <div className="w-full flex items-center px-3 justify-center">
                            <span className="text-lmd text-center font-medium">{t("rotation")}</span>
                        </div>
                    }
                    cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) =>
                        <ItemExportQuantity cellData={cellData} type={REASON_EXPORT_TYPE.REASON_TYPE_STOCK_TRANSFER} />
                    }
                />
                <Column
                    dataField="export_for_packing_in_period"
                    format="fixedPoint"
                    width={150}

                    alignment="center"
                    headerCellRender={() =>
                        <div className="w-full flex items-center px-3 justify-center">
                            <span className="text-lmd text-center font-medium">{t("packing")}</span>
                        </div>
                    }
                    cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) =>
                        <ItemExportQuantity cellData={cellData} type={REASON_EXPORT_TYPE.REASON_TYPE_PACKING} />
                    }
                />
                <Column
                    dataField="export_for_handle_error_in_period"
                    format="fixedPoint"
                    width={150}

                    alignment="center"
                    headerCellRender={() =>
                        <div className="w-full flex items-center px-3 justify-center">
                            <span className="text-lmd text-center font-medium">{t("handle_error_or_fail")}</span>
                        </div>
                    }
                    cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) =>
                        <ItemExportQuantity cellData={cellData} type={REASON_EXPORT_TYPE.REASON_TYPE_ERROR_PROCESSING} />
                    }
                />
                <Column
                    dataField="export_other_in_period"
                    format="fixedPoint"
                    width={150}

                    alignment="center"
                    headerCellRender={() =>
                        <div className="w-full flex items-center px-3 justify-center">
                            <span className="text-lmd text-center font-medium">{t("other")}</span>
                        </div>
                    }
                    cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) =>
                        <ItemExportQuantity cellData={cellData} type={REASON_EXPORT_TYPE.REASON_TYPE_OTHER} />
                    }
                />
            </Column>
            <Column
                dataField="export_grand_total"
                format="fixedPoint"
                width={150}
                alignment="center"
                headerCellRender={() =>
                    <div className="w-full flex items-center px-3 justify-center">
                        <span className="text-lmd text-center font-medium">{t("total_export_value")}</span>
                    </div>
                }
                cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) =>
                    <ItemExportAmount cellData={cellData} />
                }
            />
        </DataGrid >
    );
})