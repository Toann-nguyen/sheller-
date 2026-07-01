
import moment from "moment";
import React, { useEffect, useRef } from 'react';
import { CheckBox } from "src/based/components/common/checkbox";
import { ButtonBase, ButtonSquare, DatePickerAnt, DateRangePickerAnt, IconBase, InputBox, InputCKediter, InputEditing, ItemChip, RadioGroup, Search } from "web-components";
import { sales } from '../data/data';

import PivotGridDataSource from 'devextreme/ui/pivot_grid/data_source';

import Chart, {
    AdaptiveLayout,
    CommonSeriesSettings,
    Size,
    Tooltip,
} from 'devextreme-react/chart';

import PivotGrid, {
    FieldChooser,
} from 'devextreme-react/pivot-grid';


const dataSource = new PivotGridDataSource({
    fields: [{
        caption: 'Region',
        width: 120,
        dataField: 'region',
        area: 'row',
        sortBySummaryField: 'Total',
    }, {
        caption: 'City',
        dataField: 'city',
        width: 150,
        area: 'row',
    }, {
        dataField: 'date',
        dataType: 'date',
        area: 'column',
    }, {
        groupName: 'date',
        groupInterval: 'month',
        visible: false,
    }, {
        caption: 'Total',
        dataField: 'amount',
        dataType: 'number',
        summaryType: 'sum',
        format: 'currency',
        area: 'data',
    }],
    store: sales,
});

const currencyFormatter = new Intl.NumberFormat(
    'en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
},
);

function customizeTooltip(args) {
    const valueText = currencyFormatter.format(args.originalValue);
    return {
        html: `${args.seriesName} | Total<div class="currency">${valueText}</div>`,
    };
}

let data = [
    { value: "1", label: 'Item 1' },
    { value: "2", label: 'Item 2' },
    { value: "3", label: 'Item 3' },
    { value: "4", label: 'Item 4' },
    { value: "5", label: 'Item 5' },
]

const columns = ['CompanyName', 'City', 'State', 'Phone', 'Fax'];


export function HomePublicScreen() {
    const chart = useRef<any>(null);
    const pivotGrid = useRef<any>();

    useEffect(() => {
        setTimeout(() => {
            pivotGrid.current?.bindChart(chart.current, {
                dataFieldsDisplayMode: 'splitPanes',
                alternateDataFields: false,
            });
            setTimeout(() => {
                dataSource.expandHeaderItem('row', ['North America']);
                dataSource.expandHeaderItem('column', [2013]);
            });
        }, 2000)
    }, [chart, pivotGrid])

    return (
        <React.Fragment>
            <div className="w-full h-full p-4 space-y-3 overflow-y-auto">
                <div className="long-title">
                    <h3>Sales Amount by Region</h3>
                </div>
                <Chart ref={(ref) => { chart.current = ref?.instance; }}>
                    <Size height={200} />
                    <Tooltip enabled={true} customizeTooltip={customizeTooltip} />
                    <CommonSeriesSettings type="bar" />
                    <AdaptiveLayout width={450} />
                </Chart>

                <PivotGrid
                    id="pivotgrid"
                    dataSource={dataSource}
                    allowSortingBySummary={true}
                    allowFiltering={true}
                    showBorders={true}
                    showColumnTotals={false}
                    showColumnGrandTotals={false}
                    showRowTotals={false}
                    showRowGrandTotals={false}
                    ref={(ref) => { pivotGrid.current = ref?.instance; }}
                >
                    <FieldChooser enabled={true} height={400} />
                </PivotGrid>

                {/* <UploadImage
                id={"upload_backgroud_full_size"}
                imageSizeLabel={"[400*200]"}
                className='w-[331px] h-[190px]'
                type={"full_upload"} onChangeImage={() => { }} /> */}
                <ButtonBase label="test" template="ActionBase" />
                <InputCKediter onChange={function (value: any): void {
                    throw new Error("Function not implemented.");
                }} />
                <ButtonSquare>
                    <span>01</span>
                </ButtonSquare>
                <RadioGroup data={data} />
                <div className="justify-end items-start">
                    <RadioGroup data={data} className="grap-x-4 gap-y-2" />
                </div>

                <button className="text-gray-500 hover:text-red-400">
                    <IconBase icon="delete-outline" size={16} color={"currentColor"} />
                </button>

                <CheckBox label="Check box" />
                <ItemChip label="L1" checked={false} />
                <ItemChip label="Chip 1" checked={false} round />
                <Search />
                <InputBox />
                <InputEditing placeholder="aaaaaa" autoFocus />
                <DateRangePickerAnt
                    start={moment()}
                    end={moment().add(1, 'day')}
                    onChangeStart={() => { }}
                    onChangeEnd={() => { }}
                    format={"DD/MM/YYYY"}
                />
                <DatePickerAnt
                    onChange={(value?: moment.Moment | undefined) => { }}
                    format={"DD/MM/YYYY"}
                    showTime={"HH:mm"}
                />

            </div>
        </React.Fragment>
    );
}