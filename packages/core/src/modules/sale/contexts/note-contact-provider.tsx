
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from 'react';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { ContactAPI } from '../../../based/servers';
import { NoteModel, OBJECT_TYPE_NOTE } from '../../../models';
import { NoteCustomerUseCase } from '../../customer/usecase/customer-usecase';
import { NoteContactUseCase } from '../usecase';
export class NoteContactFilterType extends IContextFilter {
    @observable start?: string = moment().startOf('week').format('YYYY-MM-DD');
    @observable end?: string = moment().endOf('week').format('YYYY-MM-DD');
    constructor() {
        super();
        makeObservable(this);
    }
};


export class NoteContactContextType extends IBaseContextType<NoteModel, NoteContactFilterType> {
    dataCreate: NoteModel = new NoteModel();
    isValidate: () => boolean = () => true;
    createNote: () => Promise<any> = async () => { };
    resetForm: () => void = () => { };
    onDeleteNote: (id: number) => Promise<any> = async () => { };
    openModalCreate: boolean = false;
    setOpenModalCreate: (value: boolean) => void = () => { };
    onUpdateNote: () => Promise<any> = async () => { };
    setDataCreate: (value: NoteModel) => void = () => { };
};

export const NoteContactContext = React.createContext<NoteContactContextType | null>(null);

interface IProviderProps {
    children: React.ReactNode;
    id?: number;
    object_type?: number;
}

const NoteContactProvider = observer(({ children, id, object_type }: IProviderProps) => {
    const [dataCreate, setDataCreate] = React.useState<NoteModel>(new NoteModel());
    const [openModalCreate, setOpenModalCreate] = React.useState(false);
    const [, forceUpdate] = React.useReducer(x => x + 1, 0);
    const context = useBaseContextProvider<NoteContactFilterType, NoteModel>(
        new NoteContactFilterType(),
        request
    );

    React.useMemo(() => {
        context.onRefresh();
    }, [])

    async function request(
        filter: NoteContactFilterType,
        index: number,
        pageSize: number,
    ): Promise<{ count: number, list: NoteModel[], offset: number }> {
        let rs;
        if (object_type === OBJECT_TYPE_NOTE.LEAD) {
            const uc = new NoteContactUseCase();
            rs = await uc.fetchInternal({
                ...filter,
                pageSize: 1000,
            }, index, pageSize, id!)
        } else if (object_type === OBJECT_TYPE_NOTE.CUSTOMER) {
            const uc = new NoteCustomerUseCase();
            rs = await uc.fetchInternal({
                ...filter,
                pageSize: 1000,
            }, index, pageSize, id!)
        }

        return rs;
    }

    const isValidate = () => {
        let isValid = true;
        if (dataCreate.title?.length === 0 || dataCreate.title === '' || dataCreate.title === null) {
            dataCreate.errTitle = 'please_enter_a_title';
            isValid = false;
        }

        return isValid;
    }

    const createNote = async () => {
        const res = {
            status: false,
            msg: '',
            data: {}
        }
        const param = {
            content: "",
            title: "Ghi chú mới",
            object_type: object_type,
            object_id: id
        }
        
        const resApi = await ContactAPI.createNote(param)
        if (resApi.Status) {
            res.status = true;
            res.msg = resApi.Message;
            res.data = resApi.Data;

            let model = new NoteModel();
            model.id = resApi.Data.data.id;
            model.title = resApi.Data.data.title;
            model.content = resApi.Data.data.content;
            model.object_id = resApi.Data.data.object_id;
            model.object_type = resApi.Data.data.object_type;
            model.object_type_label = resApi.Data.data.object_type_label;
            model.lastest_update_at = resApi.Data.data.lastest_update_at;
            model.errTitle = undefined;

            let temp = [model, ...context.data];
            context.setData(temp);
            setDataCreate(model);
            context.setCreate(true);

        }
        return res;

    }

    const onDeleteNote = async (id: number) => {
        const res = {
            status: false,
            message: ''
        }
        const resApi = await ContactAPI.deleteNote(id)
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message;
            let temp = context.data.filter(x => x.id !== id)
            context.setData([...temp]);
            context.setCreate(false)
        } else {
            res.message = resApi.Message;
            res.status = false;
        }
        return res;
    }

    const onUpdateNote = async () => {
        const res = {
            status: false,
            msg: '',
            data: {}
        }
        const param = {
            content: dataCreate.content,
            title: dataCreate.title,
            object_type: object_type,
            object_id: id
        }
        const resApi = await ContactAPI.updateNote(dataCreate.id, param)
        if (resApi.Status) {
            res.status = true;
            res.msg = resApi.Message;
            res.data = resApi.Data;
            dataCreate.errTitle = undefined;
            forceUpdate();
        }
        return res;
    }
    React.useMemo(() => {
        context.onRefresh();
    }, [])

    const resetForm = () => {
        context.setCreate(false);
        dataCreate.id = undefined;
        dataCreate.title = undefined;
        dataCreate.content = '';
        dataCreate.object_id = undefined;
        dataCreate.object_type = undefined;
        dataCreate.object_type_label = undefined;
        dataCreate.lastest_update_at = undefined;
        setDataCreate(new NoteModel());
    }

    return <NoteContactContext.Provider value={{
        ...context,
        dataCreate,
        isValidate,
        createNote,
        resetForm,
        onDeleteNote,
        openModalCreate,
        setOpenModalCreate,
        onUpdateNote,
        setDataCreate
    }}>
        {children}
    </NoteContactContext.Provider >
})
export { NoteContactProvider };

