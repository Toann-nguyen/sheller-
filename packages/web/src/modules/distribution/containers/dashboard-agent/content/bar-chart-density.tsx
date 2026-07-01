import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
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
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";

export class DataDensityConvert {
    date!: string;
    value1!: number;
    description!: string;
    status!: string;
}

const getRandomDate = () => {
    const start = new Date(2020, 0, 1); // Start date (January 1, 2020)
    const end = new Date(); // Current date
    const randomDate = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
    return randomDate.toISOString();
};

const getRandomNumber = (min: number, max: number) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

const getRandomStatus = () => {
    const statuses = ['active', 'inactive', 'pending'];
    return statuses[Math.floor(Math.random() * statuses.length)];
};

const generateFakeData = (count: number): DataDensityConvert[] => {
    const data: DataDensityConvert[] = [];

    for (let i = 0; i < count; i++) {
        data.push({
            date: getRandomDate(),
            value1: getRandomNumber(10, 1000),
            description: `Description ${i + 1}`,
            status: getRandomStatus(),
        });
    }

    return data;
};

export const BarChartDensity = observer(() => {
    const [t,] = useTranslation("dashboard");
    const data = generateFakeData(5);

    const customizeTooltip = (arg) => {
        return {
            text: `${t("date")} ${moment(arg.argumentText).format("DD/MM/YYYY")} ${arg.seriesName}: ${currencyFormat(Math.round(Number(arg.valueText)))} ${CURRENCY_MONEY.VND}`,
        };
    };

    return (
        <div className="w-3/5">
            <div className="py-3">{t("value_import")}</div>
            <Chart
                id="chart"
                palette={['#5B91F4', '#03703C', '#ED6E33', '#574191']}
                dataSource={data.map(el => ({
                    ...el,
                    date: new Date(el.date)
                }))}
                size={{ height: 310 }}
            >
                <CommonSeriesSettings argumentField="date" type="bar" barWidth={20} />

                <ArgumentAxis
                    type='continuous'
                    label={{
                        format: "dd/MM"
                    }}
                />
                <CommonAxisSettings discreteAxisDivisionMode="crossLabels" />
                <ValueAxis name="valueAxis1" position="left" />

                {
                    data.map((item, index) => (
                        <Series
                            key={index}
                            name={item.description}
                            valueField="value1"
                            type='bar'
                            barWidth={20}
                            axis="valueAxis1"
                            argumentField="date"
                            // color={item.status === 'active' ? '#5B91F4' : item.status === 'inactive' ? '#ED6E33' : '#03703C'}
                        />
                    ))
                }

                <Legend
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
        </div>
    );
});
