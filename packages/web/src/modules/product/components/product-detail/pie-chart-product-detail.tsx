import { useStatisticalProductDetailContext } from "core-modules";
import { PieChart } from "devextreme-react";
import { Connector, Font, Label, Legend, Series, Size } from "devextreme-react/chart";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, Loading } from "web-components";
const EmptyDataPieChart = observer(() => {
    const { t, } = useTranslation("product", { keyPrefix: "detail" });
    return (
        <div className="flex flex-col w-full h-full items-center justify-center gap-2 text-gray-300">
            <IconBase icon="piechart-outline" size={60} color={Colors.gray[300]} />
            {t('no_data')}
        </div>
    )

})
export const PieChartProductDetail = observer(() => {
    const { t, } = useTranslation("product", { keyPrefix: "detail" });
    const { data, getDataImportProportion } = useStatisticalProductDetailContext()
    const [isFetching, setIsFetching] = useState(true)
    const getData = async () => {
        await setIsFetching(true);
        const res = await getDataImportProportion();
        if (res.status) {
            data.importProportion = res.data;
        }
        await setIsFetching(false);
    }

    useEffect(() => {
        getData();
    }, [
        data.filter?.timeDate?.start,
        data.filter?.timeDate?.end,
        data.filter?.product_id
    ])
    return (
        <div className="w-[310px] h-[330px] p-3 flex-none border border-gray-200">
            <div className="text-llg font-medium text-center">
                {t('proportion_of_goods_imported_from_suppliers')}
            </div>
            {isFetching && <div className="h-full w-full flex flex-col justify-center items-center" >
                <Loading />
            </div>}
            {!isFetching && data?.importProportion?.length === 0 && <EmptyDataPieChart />}
            {!isFetching && data?.importProportion?.length > 0 && <ChartPie data={data} />}
            {/* <EmptyDataPieChart /> */}
            {/* <ChartPie /> */}
        </div >
    )
})


export const ChartPie = observer(({ data }) => {
    const [t,] = useTranslation("dashboad")

    return <div className='flex justify-center items-center mt-3'>
        <PieChart id="pie"
            palette={['#03703C', '#574191', '#ED6E33', '#5B91F4']}
            dataSource={data?.importProportion}
            resolveLabelOverlapping="shift"
        >
            <Size
                height={260}
            />
            <Series argumentField="vendor_name" valueField="import_amount" >

                <Label
                    visible={true}
                    position="inside"
                    customizeText={customizeText}
                >
                    <Font size={13} />
                    <Connector visible={true} width={0.5} />
                </Label>
            </Series>
            <Legend
                position="outside"
                verticalAlignment="bottom"
                horizontalAlignment="center"
                itemTextPosition="right"
                rowCount={data?.importProportion?.length}
            />
        </PieChart>
    </div>
})

function customizeText(arg) {
    return `${arg.percentText}`;
}