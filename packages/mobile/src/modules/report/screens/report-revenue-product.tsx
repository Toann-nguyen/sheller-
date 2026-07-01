import { Colors, fontStyles } from 'app-assets';
import { currencyFormat, DV_WIDTH } from 'app-common';
import { Default } from 'app-component';
import { useStores } from 'app-store';
import { dataDateRangeFilter, hitSlop, TYPE_DATE } from 'core-assets';
import { ListRevenueProductProvider } from 'core-modules';
import {
  BarChart,
  PieChart
} from 'echarts/charts';
import {
  GridComponent, LegendComponent, TitleComponent,
  TooltipComponent
} from 'echarts/components';
import * as echarts from 'echarts/core';
import { EChartsOption } from 'echarts/types/dist/shared';
import { observer } from "mobx-react";
import moment from 'moment';
import { Row, ScrollView, Stack, Text, View } from "native-base";
import * as React from 'react';
import { TouchableOpacity } from 'react-native';
import Icon from "react-native-vector-icons/Ionicons";
import SvgChart, { SVGRenderer } from 'wrn-echarts/lib/module/svgChart';
import { ModalDateFilter } from '../../../containers/home/modal-date-filter';
import styles from "./styles/menu-report";
// register extensions
echarts.use([
  TitleComponent,
  TooltipComponent,
  GridComponent,
  LegendComponent,
  SVGRenderer,
  // ...
  BarChart,
  PieChart
])

let option: EChartsOption = {
  tooltip: {
    trigger: 'item',
    textStyle: {
      fontSize: 12,
    },
    formatter: '{a} {b}\n{c} ({d}%)'
  },
  legend: {
    bottom: '0%',
    left: 'center',
  },
  grid: {
  },
  series: [
    {
      top: 0,
      name: 'Doanh thu',
      type: 'pie',
      radius: ['40%', '70%'],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 10,
        borderColor: '#fff',
        borderWidth: 2,
      },
      label: {
        show: false,
        position: 'center'
      },
      emphasis: {
        label: {
          show: true,
          fontSize: 12,
          fontWeight: 'bold'
        }
      },
      labelLine: {
        show: false
      },
      data: [
        { value: 1048, name: 'Search Engine' },
        { value: 735, name: 'Direct' },
        { value: 580, name: 'Email' },
        { value: 484, name: 'Union Ads' },
        { value: 300, name: 'Video Ads' }
      ]
    }
  ]
};

interface IProps {
  navigation: any
}
export const ReportRevenueProductScreen = observer(({ }: IProps) => {
  const { uiStore } = useStores();
  const svgRef = React.useRef<any>(null);
  const modalRef = React.useRef<any>(null)
  let [fromDate, setFromDate] = React.useState<number>(moment().startOf('month').valueOf());
  let [toDate, setToDate] = React.useState<number>(moment().endOf('month').valueOf());
  let [type, setType] = React.useState<TYPE_DATE>(TYPE_DATE.IN_MONTH);
  let [data, setData] = React.useState<any>([]);
  let [dataTop, setDataTop] = React.useState<any>([]);

  const provider = React.useMemo(() => {
    let p = new ListRevenueProductProvider()
    return p;
  }, [])

  React.useMemo(async () => {
    let startDate = moment(fromDate).format('YYYY-MM-DD')
    let endDate = moment(toDate).format('YYYY-MM-DD')
    provider.setFilter({
      start_date: startDate,
      end_date: endDate,
      page: 1,
      page_size: 1000,
    })
    uiStore.showLoading()
    await provider.refreshData();
    uiStore.hideLoading();
    let dataTemp: any = [];
    dataTemp = provider.data;

    dataTemp = dataTemp.filter(x => x.items && x.items.length > 0)

    dataTemp.sort((a, b) => { return (b.items[0].total_price * b.items[0].order_qty) - (a.items[0].total_price * a.items[0].order_qty) })
    let newList: any = [];
    let newList1: any = [];
    Object.assign(newList, dataTemp)
    Object.assign(newList1, dataTemp)
    let lstTOP = newList.splice(0, 8);
    let lstTemp = newList1.splice(8, newList1.length);
    let overAmout: number = lstTemp.map(x => parseInt(x.items[0].total_price)).reduce((partialSum, a) => partialSum + a);
    option.series![0].data = [...lstTOP.map(x => { return { value: x.items[0].total_price, name: x.sku } }), { value: overAmout, name: "Còn lại" }];

    let chart1: any;
    if (svgRef.current) {
      chart1 = echarts.init(svgRef.current, 'light', {
        renderer: 'svg',
        width: DV_WIDTH,
        height: DV_WIDTH + 50,
      });
      chart1.setOption(option);
    }
    setData(dataTemp)
    setDataTop(dataTop)

    // chart1.on('click', function (params) {
    //   tronLog('aaaasasaaa', params.name)
    // });
    return () => {
      chart1?.dispose()
    }

  }, [fromDate, toDate])

  const onCallBack = (from, to, type) => {
    setFromDate(from)
    setToDate(to)
    setType(type)
  }

  return (
    <View style={styles.container}>
      <Default
        leftButton
        renderTitle={() => <Stack alignItems={"center"}>
          <Text style={fontStyles.titleLarge}>Báo cáo bán hàng</Text>
          <Text style={fontStyles.sub}>{type ? dataDateRangeFilter.find(x => x.type === type)?.name : `${moment(fromDate).format('DD/MM/YYYY')} - ${moment(toDate).format('DD/MM/YYYY')}`}</Text>
        </Stack>}
        rightButton={() => <TouchableOpacity hitSlop={hitSlop}
          onPress={() => modalRef.current.open()}
        >
          <Icon name='ios-settings-outline' size={20} color={Colors.primary[1]} />
        </TouchableOpacity>
        }
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        <SvgChart ref={svgRef} />
        <Row mt={10}>
          <Stack space={2}>
            <Row>
              <Text style={fontStyles.subBlack} width={10} textAlign="center">STT</Text>
              <Text style={fontStyles.subBlack} width={150} textAlign="left">Sản phẩm</Text>
            </Row>
            {data.map((item, index) =>
              <Row key={index} height={12}>
                <Text style={fontStyles.sub} width={10} textAlign="center">{index + 1}</Text>
                <Text numberOfLines={3} style={fontStyles.sub} width={150} textAlign="left">{item.name}</Text>
              </Row>
            )}
          </Stack>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20, paddingRight: 300 }}>
            <Stack space={2}>
              <Row width={DV_WIDTH + 100}>
                <Text style={fontStyles.subBlack} textAlign="center" width={100}>Mã sản phẩm/SKU</Text>
                <Text style={fontStyles.subBlack} textAlign="center" width={100}>Đơn vị</Text>
                <Text style={fontStyles.subBlack} textAlign="center" width={70}>SL đơn hàng</Text>
                <Text style={fontStyles.subBlack} textAlign="center" width={70}>Giá nhập</Text>
                <Text style={fontStyles.subBlack} textAlign="center" width={100}>Tổng giá trị nhập</Text>
                <Text style={fontStyles.subBlack} textAlign="center" width={100}>Tổng giá trị bán</Text>
                <Text style={fontStyles.subBlack} textAlign="center" width={100}>Giảm giá</Text>
                <Text style={fontStyles.subBlack} textAlign="center" width={100}>Doanh thu</Text>
              </Row>
              {data.map((item, index) =>
                <Row key={index} width={DV_WIDTH + 100} height={12}>
                  <Text style={fontStyles.sub} width={100} textAlign="center">{item.sku}</Text>
                  <Text style={fontStyles.sub} width={100} textAlign="center">{item.items[0].counting_unit_name}</Text>
                  <Text style={fontStyles.sub} width={70} textAlign="center">{item.items[0].order_qty}</Text>
                  <Text style={fontStyles.sub} width={70} textAlign="center">{item.items[0].sale_qty}</Text>
                  <Text style={fontStyles.sub} width={100} textAlign="center">{currencyFormat(item.items[0].import_price)}</Text>
                  <Text style={fontStyles.sub} width={100} textAlign="center">{currencyFormat(parseInt(item.items[0].total_price))}</Text>
                  <Text style={fontStyles.sub} width={100} textAlign="center">{currencyFormat(parseInt(item.items[0].discount_amount))}</Text>
                  <Text style={fontStyles.sub} width={100} textAlign="center">{currencyFormat(parseInt(item.items[0].total_price))}</Text>
                </Row>
              )}
            </Stack>
          </ScrollView>
        </Row>
      </ScrollView >
      <ModalDateFilter ref={modalRef} callBack={onCallBack} dateType={type} />
    </View >
  );
})