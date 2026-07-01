import { DetailTransferContextProvider, useDetailTransferContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { HeaderDetailTransfer } from "../containers/detail-transfer/header-transfer";
import { InforDetailTransfer } from "../containers/detail-transfer/info-transfer";
import { TabDetailTransfer } from "../containers/detail-transfer/tab-transfer";

export const DetailRequestTransferScreen = () => {
    const params = useParams();

    return (
        <DetailTransferContextProvider id={params.id}>
            <ListData />
        </DetailTransferContextProvider>
    )
}
interface IProps {
}

export const ListData = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('transfer', { keyPrefix: 'create_transfer' });
    const { detail } = useDetailTransferContext()
    return <div className="w-full bg-white overflow-y-auto flex flex-col">
        <span className=" py-2 pl-4 text-[16px] text-black leading-[20px] font-medium">{t("detail_title")} {detail.code}</span>
        <HeaderDetailTransfer />
        <InforDetailTransfer />
        <TabDetailTransfer />
    </div>
})