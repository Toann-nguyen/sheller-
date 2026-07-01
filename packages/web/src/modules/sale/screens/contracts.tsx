import { HtmlEditor } from "devextreme-react";
import { useCallback, useEffect, useState } from "react";
import { InputCKediter } from "web-components";
import { ContractAPI } from "../../../../../core/src/based/servers/api";

export const ContractsScreen = () => {
    const [data, setData] = useState<any[]>([])
    // const [detail, setDetail] = useState<any>()
    const [valueContent, setValueContent] = useState<string>();

    const valueChanged = useCallback((value) => {
        setValueContent(value);
    }, [setValueContent]);


    // const currentTabChanged = useCallback((e: SelectBoxTypes.ValueChangedEvent) => {
    //     setCurrentTab(e.value);
    // }, [setCurrentTab]);
    useEffect(() => {
        ContractAPI.listContractTemplate().then((res) => {
            setData(res.Data.data)
        })
    }, [])

    const onSave = () => {
        let param = {
            "contract_template_category_id": 1,
            "name": "Hợp đồng mua hàng " + data.length,
            "description": "Hợp đồng mua hàng " + data.length,
            "is_active": 1,
            "type": 1,
            "template_text": valueContent,
        }
        ContractAPI.createContractTemplate(param).then((res) => {
        })
    }
    return (
        <div className='w-full h-full overflow-y-auto'>
            <button onClick={onSave}>
                SAVE
            </button>
            <div className='flex flex-col overflow-auto h-[100px]'>
                {data.map((item, index) =>
                    <button key={index} onClick={() => { setValueContent(item.template_text) }}>
                        <span>{item.name}</span>
                    </button>
                )}
            </div>
            <div style={{ width: '100%', height: '100%', }}>
                <InputCKediter value={valueContent} onChange={valueChanged} />
            </div>
            <div>
                <h3>HTML Content:</h3>
                <HtmlEditor disabled value={valueContent} />
            </div>
        </div>
    );
}
