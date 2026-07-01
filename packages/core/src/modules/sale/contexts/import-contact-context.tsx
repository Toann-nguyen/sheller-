import { observer } from "mobx-react";
import React, { useContext, useState } from "react";
import { ContactAPI } from "../../../based/servers";
import { ImportContactModel, ResponseUseCase } from "../../../models";

export type ImportContactContextType = {
    data?: ImportContactModel;
    setData: (value: ImportContactModel) => void;
    onSubmit: () => Promise<ResponseUseCase<any>>;
    onClear: () => void;
}
export const ImportContactsContext = React.createContext<ImportContactContextType>({
    data: undefined,
    setData: (value: ImportContactModel) => (() => { }),
    onSubmit: () => new Promise(() => { }),
    onClear: () => { }
});
export function useImportContactsContext(): ImportContactContextType {
    return useContext(ImportContactsContext)
}

interface IProps {
    children: React.ReactNode;

}

export const ImportContactProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderImportContactContext()
    return <ImportContactsContext.Provider value={zoomUsValue}>{children}</ImportContactsContext.Provider>
})

function useProviderImportContactContext(): ImportContactContextType {
    const [data, setData] = useState<ImportContactModel>(new ImportContactModel())

    const onSubmit = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "import_failed",
        }

        if (!data.dataMerge[0].value) {
            res.message = "enter_import_email";
            return res;
        }
        if (!data.dataMerge[1].value) {
            res.message = "enter_import_phone";
            return res;
        }
        if (!data.dataMerge[3].value) {
            res.message = "enter_import_sku";
            return res;
        }
        try {

            // your file name in the second param should be constructed of the string that you have logged and split earlier.
            var fileToUpload = new File([data.file!], data.file?.name!, {
                type: data.file!.type,
            });

            var formdata = new FormData();
            let temp: any = data.file;
            // temp.mine = data.file?.type;
            formdata.append("file", fileToUpload);
            formdata.append("matching_fields", JSON.stringify(data.dataMerge.map(x => {
                return x.key;
            })));
            for (const value of formdata.keys()) {
                console.log("key", value);
            }
            for (const value of formdata.values()) {
                console.log("value", value);
            }
            const resApi = await ContactAPI.importContact(formdata);
            console.log('resapiii', resApi);
            if (resApi.Status) {
                res.status = true;
                res.message = "import_success";
                setData(new ImportContactModel());
                return res;
            }
        } catch (e) {
            console.log('e', e)
        }
        return res;
    }

    const onClear = () => {
        let temp = new ImportContactModel();
        data.dataMerge = [];
        Object.assign(data, temp);
    }

    return {
        data, setData, onSubmit,
        onClear
    }
}