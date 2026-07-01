
import { DetailExportProvider } from "core-modules";
import { observer } from 'mobx-react';
import { useParams } from "react-router-dom";
import { HeaderDetailExport } from "../containers/deltail-export-warehouse/header-detail-export";
import { InfoDetailExport } from "../containers/deltail-export-warehouse/info-detail-export/info-detail-export";
import { TabDetailExport } from "../containers/deltail-export-warehouse/tab-detail-export";
export const DetailExportWarehouseScreen = observer(() => {
    const params = useParams();
    return <DetailExportProvider id={params.id || ""}>
        <DetailData />
    </DetailExportProvider>
})
interface IProps {

}
export const DetailData = observer((props: IProps) => {
    return (
        <div className='w-full h-full z-0 bg-white overflow-y-auto flex flex-col'>
            <HeaderDetailExport />
            <InfoDetailExport />
            <TabDetailExport />
        </div >
    )
})

