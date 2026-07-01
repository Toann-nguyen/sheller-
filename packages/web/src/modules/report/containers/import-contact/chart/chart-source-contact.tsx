
import { useImportContactReportContext } from 'core-modules';
import { Legend } from 'devextreme-react/chart';
import PieChart, {
  Connector,
  Font,
  Label,
  Series
} from 'devextreme-react/pie-chart';
import { observer } from 'mobx-react';

export const ChartPieSourceContact = observer(() => {
  const { data } = useImportContactReportContext()

  return <div className='w-full flex justify-center'>
    {data.getMajoritySourceContactOccupyLargest.length == 0 &&
      <img src='/images/app/not-found.jpg' className='w-[250px] h-[250px] object-cover' />
    }
    {data.getMajoritySourceContactOccupyLargest.length > 0 &&
      <PieChart id="pie" size={{ height: 180 }}
        palette={["#ED6E33", "#574191", "#03703C", "#5B91F4"]}
        dataSource={data.getMajoritySourceContactOccupyLargest}
        resolveLabelOverlapping="shift"
      >
        <Series
          argumentField="source_item"
          hoverMode='onlyPoint'
          valueField="source_count" >
          <Label
            position="inside"
            // radialOffset={50}
            visible={true}
            customizeText={customizeText}
          >
            <Font size={16} />
            <Connector visible={true} width={0.5} />
          </Label>
        </Series>
        <Legend
          margin={{ top: 50, left: 50 }}
          position='outside'
          columnCount={1}
        />
      </PieChart>
    }

  </div>

})
function customizeText(arg) {
  return `${arg.percentText}`;
}

