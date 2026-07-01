import { currencyFormat } from 'core-common';
import { useStatisticalProductDetailContext } from 'core-modules';
import {
    ArgumentAxis,
    Chart,
    CommonAxisSettings,
    CommonSeriesSettings,
    Legend,
    Series,
    Tooltip,
    ValueAxis
} from 'devextreme-react/chart';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase, Loading } from 'web-components';

const EmptyDataSaleChart = observer(() => {
    const { t } = useTranslation("product", { keyPrefix: "detail" });
    return (
        <div className="flex flex-col w-full h-full items-center justify-center gap-2 text-gray-300">
            <IconBase icon="barchart-outline" size={60} color={Colors.gray[300]} />
            {t('no_data')}
        </div>
    );
});

export const SaleChartProductDetail = observer(() => {
    const { t } = useTranslation("product", { keyPrefix: "detail" });
    const { data, getDataSellingOutput } = useStatisticalProductDetailContext();
    const [isFetching, setIsFetching] = useState(true);


    const customizeTooltip = (arg: any) => {
        return {
            text: `${t("date")} ${arg.argumentText} ${arg.seriesName} : ${currencyFormat(arg.valueText)}`,
        };
    };

    const getData = async () => {
        setIsFetching(true);
        const res = await getDataSellingOutput();
        if (res.status) {
            // data.sellingOutput = res.data;
            const result = res.data.every(item =>
                item.amount === "0.00" &&
                item.min_weight_qty === 0 &&
                item.min_weight_qty_detail === null
            ) ? [] : res.data;
            data.sellingOutput = result?.map(item => {
                return {
                    ...item,
                    date: moment(item.date).format('DD/MM'),
                    amount: Number(item.amount),
                }
            })
        }
        setIsFetching(false);
    };

    useEffect(() => {
        getData();
    }, [
        data.filter?.timeDate?.start,
        data.filter?.timeDate?.end
    ]);

    return (
        <div className="w-[calc(100%-322px)] h-[330px] p-3 flex-none border border-gray-200">
            <div className="text-llg font-medium text-left">
                {t('selling_output')}
            </div>
            {isFetching && (
                <div className="h-full w-full flex flex-col justify-center items-center">
                    <Loading />
                </div>
            )}
            {!isFetching && data?.sellingOutput.length === 0 && <EmptyDataSaleChart />}
            {!isFetching && data?.sellingOutput.length > 0 && (
                <>
                    <div className='w-full flex justify-between pt-3 pb-2.5'>
                        <span>{t('value')} </span>
                        <span>{t('quantity')}</span>
                    </div>
                    <Chart
                        id="chart"
                        dataSource={data?.sellingOutput}
                        size={{ height: 250 }}
                    >
                        <ArgumentAxis
                            label={{ format: value => moment(value).format('DD/MM') }}
                        />
                        <CommonAxisSettings discreteAxisDivisionMode="crossLabels" />
                        <ValueAxis grid={{ visible: true }} name="valueAxis1" position="left" />
                        <ValueAxis grid={{ visible: true }} name="valueAxis2" position="right" />
                        <CommonSeriesSettings argumentField="amount" type='stackedbar' />
                        <Series
                            argumentField='date'
                            valueField="amount"
                            name={t('value')!}
                            color="#C2DBFF"
                            barWidth={40}
                            width={2}
                            axis="valueAxis1"
                            type='stackedbar'
                        />
                        <Series
                            point={{ size: 8 }}
                            valueField="min_weight_qty"
                            argumentField='date'
                            type='line'
                            name={t('quantity')!}
                            color="#174291"
                            axis="valueAxis2"
                            tickInterval={1}
                            label={{ format: 'decimal' }}
                        />
                        <Legend
                            orientation="horizontal"
                            verticalAlignment="bottom"
                            horizontalAlignment="center"
                            itemTextPosition="right"
                        />
                        <Tooltip
                            enabled={true}
                            location="edge"
                            customizeTooltip={customizeTooltip}
                        />
                    </Chart>
                </>
            )}
        </div>
    );
});
