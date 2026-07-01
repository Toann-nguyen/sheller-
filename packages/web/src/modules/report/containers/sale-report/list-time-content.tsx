import { currencyFormat } from "core-common"
import { useSaleReportTabContentContext } from "core-modules"
import { DataGrid } from "devextreme-react"
import { Column, DataGridTypes, Grouping, LoadPanel, Pager, Paging, Scrolling, Summary, TotalItem } from "devextreme-react/cjs/data-grid"
import { observer } from 'mobx-react'
import moment from "moment"
import { useCallback, useState } from "react"
import { useTranslation } from "react-i18next"

export const ListTimeContent = observer(() => {
    const { data, dataTab, dataWrapbyDate } = useSaleReportTabContentContext()
    const { t, } = useTranslation("sale-report");
    const [loadPanelEnabled, setLoadPanelEnabled] = useState(true);
    const onContentReady = useCallback(() => {
        setLoadPanelEnabled(false);
    }, []);
    const pageSizes = [10, 25, 50, 100];
    return (
        <DataGrid
            id="dataGridContainer"
            // ref={context.dataGridRef}
            className="sale-report-header w-full h-full  min-h-[500px]"
            dataSource={dataTab.dataSaleChart}
            height={"100%"}
            width={"100%"}
            sorting={{ mode: "single" }}
            columnAutoWidth={true}
            showBorders={true}
            // onExporting={onExporting}
            allowColumnResizing={true}
            allowColumnReordering={true}
            rowAlternationEnabled={true}
            onContentReady={onContentReady}
        >
            <LoadPanel enabled={loadPanelEnabled} />
            <Scrolling rowRenderingMode='virtual'></Scrolling>
            <Paging defaultPageSize={25} enabled={true} />
            <Pager
                visible
                showNavigationButtons={true}
            />
            <Summary>
                <TotalItem
                    column="cost"
                    alignment="right"
                    cssClass="px-3"
                    customizeText={(value) => { return currencyFormat(dataTab?.totalCount?.cost || 0) }}
                />
                <TotalItem
                    column="value_total"
                    alignment="right"
                    cssClass="px-3"
                    customizeText={(value) => { return currencyFormat(dataTab?.totalCount?.value_total || 0) }}
                />
                <TotalItem
                    column="return_amount"
                    alignment="right"
                    cssClass="px-3"
                    customizeText={(value) => { return currencyFormat(dataTab?.totalCount?.return_amount || 0) }}
                />
                <TotalItem
                    column="discount_amount"
                    alignment="right"
                    cssClass="px-3"
                    customizeText={(value) => { return currencyFormat(dataTab?.totalCount?.discount_amount || 0) }}
                />

                <TotalItem
                    column="shipping_fee"
                    alignment="right"
                    cssClass="px-3"
                    customizeText={(value) => { return currencyFormat(dataTab?.totalCount?.shipping_fee || 0) }}
                />

                <TotalItem
                    column="tax_total"
                    alignment="right"
                    cssClass="px-3"
                    customizeText={(value) => { return currencyFormat(dataTab?.totalCount?.tax_total || 0) }}
                />
                <TotalItem
                    column="receivable_total"
                    alignment="right"
                    cssClass="px-3"
                    customizeText={(value) => { return currencyFormat(dataTab?.totalCount?.receivable_total || 0) }}
                />
                <TotalItem
                    column="paid_total"
                    alignment="right"
                    cssClass="px-3"
                    customizeText={(value) => { return currencyFormat(dataTab?.totalCount?.paid_total || 0) }}
                />
                <TotalItem
                    column="incur_new_debt"
                    alignment="right"
                    cssClass="px-3"
                    customizeText={(value) => { return currencyFormat(dataTab?.totalCount?.incur_new_debt || 0) }}
                />
            </Summary>
            <Grouping autoExpandAll={true} allowCollapsing={false} />
            <Column
                groupIndex={0}
                dataField="created_at"
                format={{ type: 'dd/MM/yyyy' }}
                width={150}
                cssClass="h-10"
                alignment="left"
                dataType="date"
                caption={t("sales_date")!}
                groupCellRender={(cellData: DataGridTypes.ColumnGroupCellTemplateData) => {
                    let res = dataWrapbyDate.find(x => x.date === moment(cellData.value).format('DD/MM/YYYY'));
                    return <div className="flex flex-row h-10 items-center justify-start px-3 bg-blue-50">
                        <span>{moment(cellData.value).format('DD/MM/YYYY')} - {res?.data.length} {t("order").toLocaleLowerCase()}</span>
                    </div>
                }}
                headerCellRender={(res) => {
                    return <div className="w-full px-3 flex flex-row items-center justify-start">
                        <span className="text-lmd font-medium">{t("sales_date")}</span>
                    </div>
                }}
            />
            <Column
                // fixed
                fixedPosition="left"
                dataField="code"
                width={300}
                cssClass="h-10"
                alignment="left"
                caption={t("order")!}
                cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) => {
                    return <div className="">
                        <div className=" flex flex-row items-center px-3">
                            <span>#{cellData.value}</span>
                        </div>
                    </div>
                }}
                headerCellRender={(res) => {
                    return <div className="w-full px-3 flex flex-row items-center justify-start">
                        <span className="text-lmd font-medium">{t("order")}</span>
                    </div>
                }}
            />


            <Column
                dataField="cost"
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
                    return <div className="flex justify-end px-3">
                        <span>{currencyFormat(Number(cellData?.value || 0))}</span>
                    </div>
                }}
            />

            <Column
                dataField="value_total"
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
                    return <div className="flex justify-end px-3">
                        <span>{currencyFormat(Number(cellData?.value || 0))}</span>
                    </div>
                }}
            />

            <Column
                dataField="return_amount"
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
                    return <div className="flex justify-end px-3">
                        <span>{currencyFormat(Number(cellData?.value || 0))}</span>
                    </div>
                }}
            />

            <Column
                dataField="discount_amount"
                format="fixedPoint"
                width={150}
                alignment="center"
                caption={t("discount")!}
                headerCellRender={() =>
                    <div className="w-full px-3 flex items-center justify-center">
                        <span className="text-lmd text-center font-medium">{t("discount")}</span>
                    </div>
                }
                cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) => {
                    return <div className="flex justify-end px-3">
                        <span>{currencyFormat(Number(cellData?.value || 0))}</span>
                    </div>
                }}
            />

            <Column
                dataField="shipping_fee"
                format="fixedPoint"
                width={150}
                alignment="center"
                caption={t("shipping_fee")!}
                headerCellRender={() =>
                    <div className="w-full px-3 flex items-center justify-center">
                        <span className="text-lmd text-center font-medium">{t("shipping_fee")}</span>
                    </div>
                }
                cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) => {
                    return <div className="flex justify-end px-3">
                        <span>{currencyFormat(Number(cellData?.value || 0))}</span>
                    </div>
                }}
            />

            <Column
                dataField="tax_total"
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
                    return <div className="flex justify-end px-3">
                        <span>{currencyFormat(Number(cellData?.value || 0))}</span>
                    </div>
                }}
            />

            <Column
                dataField="receivable_total"
                format="fixedPoint"
                width={150}
                alignment="center"
                caption={t("accounts_receivable")!}
                headerCellRender={() =>
                    <div className="w-full px-3 flex items-center justify-center">
                        <span className="text-lmd text-center font-medium">{t("accounts_receivable")}</span>
                    </div>
                }
                cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) => {
                    return <div className="flex justify-end px-3">
                        <span>{currencyFormat(Number(cellData?.value || 0))}</span>
                    </div>
                }}
            />

            <Column
                dataField="paid_total"
                format="fixedPoint"
                width={150}
                alignment="center"
                caption={t("actual_revenue")!}
                headerCellRender={() =>
                    <div className="w-full px-3 flex items-center justify-center">
                        <span className="text-lmd text-center font-medium">{t("actual_revenue")}</span>
                    </div>
                }
                cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) => {
                    return <div className="flex justify-end px-3">
                        <span>{currencyFormat(Number(cellData?.value || 0))}</span>
                    </div>
                }}
            />

            <Column
                dataField="incur_new_debt"
                format="fixedPoint"
                width={150}
                alignment="center"
                caption={t("new_outstanding_debts")!}
                headerCellRender={() =>
                    <div className="w-full px-3 flex items-center justify-center">
                        <span className="text-lmd text-center font-medium">{t("new_outstanding_debts")}</span>
                    </div>
                }
                cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) => {
                    return <div className="flex justify-end px-3">
                        <span>{currencyFormat(Number(cellData?.value || 0))}</span>
                    </div>
                }}
            />
        </DataGrid >
    )
})
