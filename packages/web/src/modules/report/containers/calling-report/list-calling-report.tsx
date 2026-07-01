import { useCallingReportContext } from "core-modules"
import { DataGrid } from "devextreme-react"
import { Column, DataGridTypes, Grouping, Pager, Paging, Scrolling } from "devextreme-react/cjs/data-grid"
import { observer } from 'mobx-react'
import moment from "moment"
import { useTranslation } from "react-i18next"

export const ListCallingReport = observer(() => {
    const { data } = useCallingReportContext();
    const { t, } = useTranslation("report", { keyPrefix: "calling" });
    // const [loadPanelEnabled, setLoadPanelEnabled] = useState(true);
    // const onContentReady = useCallback(() => {
    //     setLoadPanelEnabled(false);
    // }, []);

    return (
        <DataGrid
            id="dataGridContainer"
            className="sale-report-header w-full h-full  min-h-[500px]"
            dataSource={data.data}
            height={"100%"}
            width={"100%"}
            sorting={{ mode: "single" }}
            columnAutoWidth={true}
            showBorders={true}
            allowColumnResizing={true}
            allowColumnReordering={true}
            rowAlternationEnabled={true}
        // onContentReady={onContentReady}
        >
            {/* <LoadPanel enabled={loadPanelEnabled} /> */}
            <Scrolling rowRenderingMode='virtual'></Scrolling>
            <Paging defaultPageSize={25} enabled={true} />
            <Pager
                visible
                showNavigationButtons={true}
            />

            <Grouping autoExpandAll={true} allowCollapsing={true} />
            <Column
                fixed
                groupIndex={0}
                fixedPosition="left"
                dataField="name"
                caption={t("staff")!}
                headerCellRender={(res) => {
                    return <div className="px-3 py-1 flex flex-row items-center justify-start">
                        <span className="text-lmd font-medium">{t("staff")}</span>
                    </div>
                }}
                groupCellRender={(cellData: DataGridTypes.ColumnCellTemplateData) => {
                    return <div className="flex-none py-1 flex flex-row items-center z-0 justify-start text-llg px-3">{cellData?.value}</div>
                }}
            />


            <Column
                fixed
                fixedPosition="left"
                width={200}
                dataField="field_name" caption={t("field_name")!}
                cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) => {
                    return <div className="flex px-3 py-1">
                        <span>{t(cellData.value)}</span>
                    </div>
                }}
                headerCellRender={(res) => {
                    return <div className="px-3 py-1 flex flex-row items-center justify-start">
                        <span className="text-lmd font-medium">{t("field_name")}</span>
                    </div>
                }}
            />

            {data.dataColumn.map((item, index) =>
                <Column
                    key={index}
                    dataField={item.title}
                    format="fixedPoint"
                    width={120}
                    alignment="center"
                    caption={moment(item.title).format("DD/MM/YYYY")}
                    cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) => {
                        return <ItemValue cellData={cellData} date={item.title} />
                    }}
                />
            )}
        </DataGrid >
    )
})

interface ItemValueProps {
    date: string;
    cellData: DataGridTypes.ColumnCellTemplateData;
}
const ItemValue = ({ date, cellData }: ItemValueProps) => {
    let temp = cellData.data?.call_data?.find((item: any) => item.date === date);
    return <div className="flex px-3 justify-center items-center">
        {cellData.data.field_name === "total_discussed" || cellData.data.field_name === "total_waiting_time" ?

            <span>{temp ? Math.round(temp[cellData.data.field_name] / 60000) : 0}</span>
            : <span>{temp ? temp[cellData.data.field_name] : 0}</span>
        }
    </div>
}