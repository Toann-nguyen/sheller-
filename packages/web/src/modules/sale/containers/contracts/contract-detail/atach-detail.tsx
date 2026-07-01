import { useContractDetailsContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";

export const AtachDetail = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const data = useContractDetailsContext()

    const bytesToSize = (bytes) => {
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
        if (bytes == 0) return '';
        const i = parseInt(Math.floor(Math.log(bytes) / Math.log(1024)).toString(), 10);
        if (i === 0) return `${bytes} ${sizes[i]}`;
        return `${(bytes / (1024 ** i)).toFixed(1)} ${sizes[i]}`;
    }

    return (
        <div className='w-full flex flex-col flex-none border-b border-gray-100'>
            <div className='w-full flex flex-col'>
                <div className="w-full flex flex-col">
                    {data?.documents?.map((item, index) =>
                        <div key={index} className="flex flex-row items-center border-b border-gray-100">
                            <div className="w-8 h-full px-3 py-2 border-r border-gray-100">
                                <span className="text-black">{index + 1}</span>
                            </div>
                            <div className="group2 w-full flex flex-row space-x-1 px-3 py-2">
                                <div className="w-3/12">
                                    <a onClick={() => window.open(item.url, "_blank")}>
                                        <span className="text-blue-600 underline underline-offset-2">{item.filename}</span>
                                    </a>
                                </div>
                                <div className="w-3/12">
                                    <span className="">{moment(item.created_at).format("DD/MM/YYYY")}</span>
                                </div>
                                <div className="w-3/12">
                                    <span className="">{item.created_by_name}</span>
                                </div>
                                <div className="w-1/12">
                                    <span className="">{bytesToSize(item.filesize)}</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div >
    );
})
