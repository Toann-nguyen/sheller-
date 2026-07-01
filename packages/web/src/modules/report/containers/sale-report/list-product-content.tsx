import classNames from "classnames"
import { currencyFormat } from "core-common"
import { useSaleReportTabContentContext } from "core-modules"
import { DataGrid } from "devextreme-react"
import { Column, DataGridTypes, Grouping, LoadPanel, Pager, Paging, Scrolling, Summary, TotalItem } from "devextreme-react/cjs/data-grid"
import { observer } from 'mobx-react'
import { useCallback, useState } from "react"
import { useTranslation } from "react-i18next"
interface Iprops {
}


export const ListProductContent = observer(() => {
    // const { data } = useSaleReportContext()
    const { data, dataTab, onFilterData } = useSaleReportTabContentContext()
    const { t, } = useTranslation("sale-report");
    const [loadPanelEnabled, setLoadPanelEnabled] = useState(true);
    const onContentReady = useCallback(() => {
        setLoadPanelEnabled(false);
    }, []);
    const ProductDetailCustom = (cellData: DataGridTypes.ColumnCellTemplateData) => {
        return (
            <div className="flex flex-col w-[300px] h-full py-2 px-3 space-y-2 justify-start items-start"
            >
                <span className="font-medium text-lmd">{cellData.data?.product_name}</span>
                <div className="flex flex-col spaec-x-1 justify-start items-start">
                    <span className="text-lxs">SKU: {cellData.data?.product_sku}</span>
                    <span className="text-lxs">{t("barcode")}: {cellData.data?.barcode}</span>

                </div>
            </div>
        )
    }

    const pageSizes = [10, 25, 50, 100];

    return (
        <DataGrid
            id="dataGridContainer"
            // ref={context.dataGridRef}
            className="sale-report-header w-full h-full min-h-[500px]"
            dataSource={dataTab.dataProductChart}
            height={"100%"}
            width={"100%"}
            columnAutoWidth={true}
            allowColumnResizing={true}
            rowAlternationEnabled={true}
            sorting={{ mode: "none" }}
            showBorders={true}
        // onExporting={onExporting}
        >
            <LoadPanel enabled={loadPanelEnabled} />
            <Scrolling rowRenderingMode='virtual'></Scrolling>
            <Paging defaultPageSize={25} enabled={true} />
            <Pager
                visible
                showNavigationButtons={true}
            />
            <Grouping
                autoExpandAll={false}
            />
            <Summary>
                <TotalItem
                    alignment="right"
                    cssClass="px-3"
                    column="quantities"
                    summaryType="count"
                    customizeText={(value) => { return `${t("count")}:  ` + currencyFormat(dataTab.totalCount?.quantity) }}
                />
                <TotalItem
                    column="costs"
                    alignment="right"
                    cssClass="px-3"
                    customizeText={(value) => { return currencyFormat(dataTab?.totalCount?.cost || 0) }}
                />
                <TotalItem
                    column="value_totals"
                    alignment="right"
                    cssClass="px-3"
                    customizeText={(value) => { return currencyFormat(dataTab?.totalCount?.value_total || 0) }}
                />
                <TotalItem
                    column="return_amounts"
                    alignment="right"
                    cssClass="px-3"
                    customizeText={(value) => { return currencyFormat(dataTab?.totalCount?.return_amount || 0) }}
                />
                <TotalItem
                    column="tax_totals"
                    alignment="right"
                    cssClass="px-3"
                    customizeText={(value) => { return currencyFormat(dataTab?.totalCount?.tax_total || 0) }}
                />
                <TotalItem
                    column="value_amounts"
                    alignment="right"
                    cssClass="px-3"
                    customizeText={(value) => { return currencyFormat(dataTab?.totalCount?.value_amount || 0) }}
                />
            </Summary>
            <Column
                // fixed
                fixedPosition="left"
                dataField="product_id"
                // width={300}
                alignment="left"
                cssClass="h-10 font-medium"
                caption={t("product")!}
                cellRender={ProductDetailCustom}
                headerCellRender={() =>
                    <div className="w-full h-[60px] px-3 flex flex-row items-center justify-start">
                        <span className="text-lmd font-medium">{t("product")}</span>
                    </div>
                }
            />

            <Column
                dataField="counting_unit"
                format="fixedPoint"
                width={150}
                alignment="center"
                caption={t("counting_unit")!}
                headerCellRender={() =>
                    <div className="w-full px-3 flex items-center justify-center">
                        <span className="text-lmd text-center font-medium">{t("counting_unit")}</span>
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
                dataField="quantities"
                format="fixedPoint"
                width={150}
                alignment="center"
                caption={t("quantity")!}
                headerCellRender={() =>
                    <div className="w-full px-3 flex items-center justify-center">
                        <span className="text-lmd text-center font-medium">{t("quantity")}</span>
                    </div>
                }
                cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) => {
                    return <ItemColumn cellData={cellData} field="quantities" />
                }}
            />
            <Column
                dataField="costs"
                format="fixedPoint"
                width={150}
                alignment="center"
                caption={t("cost_price")!}
                headerCellRender={() =>
                    <div className="w-full px-3 flex items-center justify-center">
                        <span className="text-lmd text-center font-medium">{t("cost_price")}</span>
                    </div>
                }
                cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) => {
                    return <ItemColumn cellData={cellData} field="costs" align="right" />
                }}
            />

            <Column
                dataField="value_totals"
                format="fixedPoint"
                width={150}
                alignment="center"
                caption={t("sales_value")!}
                headerCellRender={() =>
                    <div className="w-full px-3 flex items-center justify-center">
                        <span className="text-lmd text-center font-medium">{t("sales_value")}</span>
                    </div>
                }
                cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) => {
                    return <ItemColumn cellData={cellData} field="value_totals" align="right" />
                }}
            />

            <Column
                dataField="return_amounts"
                format="fixedPoint"
                width={150}
                alignment="center"
                caption={t("return")!}
                headerCellRender={() =>
                    <div className="w-full px-3 flex items-center justify-center">
                        <span className="text-lmd text-center font-medium">{t("return")}</span>
                    </div>
                }
                cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) => {
                    return <ItemColumn cellData={cellData} field="return_amounts" align="right" />
                }}
            />

            <Column
                dataField="tax_totals"
                format="fixedPoint"
                width={150}
                alignment="center"
                caption={t("tax")!}
                headerCellRender={() =>
                    <div className="w-full px-3 flex items-center justify-center">
                        <span className="text-lmd text-center font-medium">{t("tax")}</span>
                    </div>
                }
                cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) => {
                    return <ItemColumn cellData={cellData} field="tax_totals" align="right" />
                }}
            />

            <Column
                dataField="value_amounts"
                format="fixedPoint"
                width={150}
                alignment="center"
                caption={t("value_amount")!}
                headerCellRender={() =>
                    <div className="w-full px-3 flex items-center justify-center">
                        <span className="text-lmd text-center font-medium">{t("value_amount")}</span>
                    </div>
                }
                cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) => {
                    return <ItemColumn cellData={cellData} field="value_amounts" align="right" />
                }}
            />


        </DataGrid >
    )
})

interface IItemProps {
    cellData: DataGridTypes.ColumnCellTemplateData
    field: string;
    align?: "center" | "right" | "left"
}

const ItemColumn = ({ cellData, field, align }: IItemProps) => {
    const renderItem = (coutingUnitId) => {
        const item = cellData.data[field].find(item => item.counting_unit_id === coutingUnitId)
        return <span>{currencyFormat(item?.qty || item.price || 0)}</span>
    }
    return <div className="">
        {cellData.data?.counting_units?.map((item, index) =>
            <div key={index} className={classNames("h-8 flex flex-row items-center px-3", {
                "border-b": cellData.data?.counting_units.length - 1 !== index,
                "justify-end": align === "right",
                "justify-start": align === "left",
                "justify-center": !align || align === "center",
            })}>
                {renderItem(item.id)}
            </div>
        )}
    </div>
}