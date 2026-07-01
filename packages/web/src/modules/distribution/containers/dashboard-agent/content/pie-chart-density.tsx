import { PieChart } from "devextreme-react";
import { Connector, Font, Label, Legend, Series, Size } from "devextreme-react/chart";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const PieChartDensity = observer(() => {
    const [t,] = useTranslation("dashboard")
    // const { data } = useDashboardContext()

    return <div className='w-2/5 flex justify-center items-center border-l ml-3'>
        {/* {data.getMajorityImportDensityOccupyLargest && data.getMajorityImportDensityOccupyLargest.length == 0 &&
            <img src='/images/app/not-found.jpg' className='w-[250px] h-[250px] object-cover' />
        } */}
        {/* {data.getMajorityImportDensityOccupyLargest && data.getMajorityImportDensityOccupyLargest.length > 0 && */}
        <PieChart id="pie"
            palette={['#03703C', '#574191', '#ED6E33', '#5B91F4']}
            dataSource={[
                {
                    vendor_name: t("total"),
                    import_amount: 10
                },
                {
                    vendor_name: t("total"),
                    import_amount: 20
                },
                {
                    vendor_name: t("total"),
                    import_amount: 70
                },
            ]}
            resolveLabelOverlapping="shift"
        >
            <Size
                height={300}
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
                visible={false}
                position="outside"
                verticalAlignment="top"
                horizontalAlignment="center"
                itemTextPosition="right"
                rowCount={2}
            />
        </PieChart>
        {/* } */}
    </div>
})

function customizeText(arg) {
    return `${arg.percentText}`;
}