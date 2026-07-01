import { useStatisticalProductDetailContext } from 'core-modules';
import Chart, { ArgumentAxis, CommonAxisSettings, CommonSeriesSettings, Legend, Series, Tooltip, ValueAxis } from 'devextreme-react/chart';
import { observer } from 'mobx-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase, Loading } from 'web-components';

const EmptyDataSaleChart = observer(() => {
    const { t, } = useTranslation("product", { keyPrefix: "detail" });
    return (
        <div className="flex flex-col w-full h-full items-center justify-center gap-2 text-gray-300">
            <IconBase icon="barchart-outline" size={60} color={Colors.gray[300]} />
            {t('no_data')}
        </div>
    )

})

export const SaleChartProductDetail = observer(() => {
    const { t, } = useTranslation("product", { keyPrefix: "detail" });
    const { data, getDataSellingOutput } = useStatisticalProductDetailContext()
    const [isFetching, setIsFetching] = useState(true)
    const customizePoint = (pointInfo: any) => {
        if (pointInfo.value === 0) {
            return {
                visible: false,
            };
        }
        return {};
    };
    const getData = async () => {
        await setIsFetching(true);
        const res = await getDataSellingOutput();
        if (res.status) {
            data.sellingOutput = res.data;
        }
        await setIsFetching(false);
    }

    useEffect(() => {
        getData();
    }, [
        data.filter?.timeDate?.start,
        data.filter?.timeDate?.end
    ])

    const customizeTooltip = (arg) => {
        return {
            text: `${t("date")} `,
            // text: `${t("date")} ${moment((arg.argumentText)).format("DD/MM/YYYY")} ${arg.seriesName} : ${arg.valueText}`,
        }
    };

    return (
        <div className="w-[calc(100%-322px)] h-[330px] p-3 flex-none border border-gray-200">
            <div className="text-llg font-medium text-left">
                {t('selling_output')}
            </div>
            {isFetching && <div className="h-full w-full flex flex-col justify-center items-center" >
                <Loading />
            </div>}
            {!isFetching && data?.sellingOutput.length === 0 && <EmptyDataSaleChart />}
            {!isFetching && data?.sellingOutput.length > 0 && <>
                <div className='w-full flex justify-between pt-3 pb-2.5'>
                    <span>{t('value')} ({t('currency_unit')})</span>
                    <span>{t('quantity')}</span>
                </div>
                <Chart
                    dataSource={data?.sellingOutput}
                    // title="Sales Overview"
                    size={{ height: 250 }}
                >
                    <ArgumentAxis
                        type='continuous'
                        label={
                            {
                                format: 'dd/MM'
                            }
                        }
                    />
                    <CommonAxisSettings
                        discreteAxisDivisionMode="crossLabels"
                    >
                    </CommonAxisSettings>
                    <CommonSeriesSettings
                        argumentField="date"
                        type="bar"
                        barWidth={40}
                        width={2}

                    />
                    <Series
                        valueField="amount"
                        name={t('value')!}
                        color="#C2DBFF"
                        
                    />
                    <Series
                        valueField="min_weight_qty"
                        name={t('quantity')!}
                        type="line"
                        axis="quantityAxis"
                        color="#174291"
                        width={1.5}
                    />
                    <ValueAxis
                    />
                    <ValueAxis
                        position="right"
                        name="quantityAxis"
                    />
                    <ArgumentAxis
                    />

                    <Legend
                        position="outside"
                        verticalAlignment="bottom"
                        horizontalAlignment="center"
                        itemTextPosition="right"
                        rowCount={1}
                    />
                    <Tooltip
                        enabled={true}
                        location="edge"
                        customizeTooltip={customizeTooltip}
                    />
                </Chart>
            </>}
        </div>
    );
}

)