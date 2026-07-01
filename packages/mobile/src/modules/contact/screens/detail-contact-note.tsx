import { fontStyles } from "app-assets";
import { Default } from "app-component";
import { useStores } from "app-store";
import { ColorsBase } from "core-assets";
import { NoteModel, OBJECT_TYPE_NOTE } from "core-model";
import { NoteContactContext, NoteContactContextType, NoteContactProvider } from "core-modules";
import { ContactAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { Stack } from "native-base";
import * as React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { ModalContactNoteDetail } from "../../../containers/detail-contact/modal-contact-note-detail";
import styles from "./styles/detail-contact-call";

interface IProps {
    route: any;
}
export const DetailContactNoteScreen = observer(({ route }: IProps) => {
    let infoContact = route.params?.infoContact;
    let type = route.params?.type;
    const renderObjectType = () => {
        if (type === "CUSTOMER") {
            return OBJECT_TYPE_NOTE.CUSTOMER
        }
        if (type === "CONTACT") {
            return OBJECT_TYPE_NOTE.LEAD
        }
        return OBJECT_TYPE_NOTE.LEAD
    }
    return (
        <NoteContactProvider id={infoContact.id} object_type={renderObjectType()}>
            <NoteContainer route={route} />
        </NoteContactProvider>
    );
})

const NoteContainer = observer(({ route }: IProps) => {
    let infoContact = route.params?.infoContact;
    let type = route.params?.type;
    const { data, onDeleteNote, setData } = React.useContext(NoteContactContext) as NoteContactContextType;
    const [itemView, setItemView] = React.useState<any>(null);
    const modalRef = React.useRef<any>(null);
    const { uiStore } = useStores();
    const renderObjectType = () => {
        if (type === "CUSTOMER") {
            return OBJECT_TYPE_NOTE.CUSTOMER
        }
        if (type === "CONTACT") {
            return OBJECT_TYPE_NOTE.LEAD
        }
        return OBJECT_TYPE_NOTE.LEAD
    }
    const onDelete = () => {
        uiStore.showLoading()
        onDeleteNote(itemView.id).then(() => {
        }).finally(() => {
            uiStore.hideLoading()
        })
    }

    const createNote = async ({ title, content }) => {
        const res = {
            status: false,
            msg: '',
            data: {}
        }
        const param = {
            content: content,
            title: title,
            object_type: renderObjectType(),
            object_id: infoContact.id
        }
        uiStore.showLoading()
        const resApi = await ContactAPI.createNote(param)
        uiStore.hideLoading()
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
            let temp = [model, ...data];
            setData(temp);

        }
        return res;
    }

    const onUpdate = async ({ title, content }) => {

        const param = {
            content: content,
            title: title,
            object_type: renderObjectType(),
            object_id: infoContact.id
        }
        uiStore.showLoading()
        const resApi = await ContactAPI.updateNote(itemView.id, param)
        uiStore.hideLoading()
        if (resApi.Status) {
            let temp = data.map(x => {
                if (x.id === itemView.id) {
                    x.title = title;
                    x.content = content;
                    x.lastest_update_at = resApi.Data.data.lastest_update_at;
                }
                return x;
            })
            setData([...temp]);
        }
    }

    const renderItem = ({ item }: any) => {
        return <TouchableOpacity style={styles2.item}
            onPress={() => {
                setItemView(item);
                modalRef.current.open()
            }}
        >
            <Text style={fontStyles.titleLarge}>{item?.title}</Text>
            <Stack>
                <Text>{moment(item?.lastest_update_at).format("HH:mm DD/MM/YYYY")}</Text>
                <Text numberOfLines={1}>{item.content}</Text>
            </Stack>
        </TouchableOpacity>
    }

    return (
        <View style={styles.container}>
            <Default title="Ghi chú" leftButton />
            <FlatList
                data={data}
                renderItem={renderItem}
            />
            <ModalContactNoteDetail
                item={itemView}
                ref={modalRef}
                onRemove={onDelete}
                onSave={itemView ? onUpdate : createNote}
            />
            <Stack position={"absolute"} bottom={8} right={3}>
                <TouchableOpacity
                    onPress={() => {
                        modalRef.current.open()
                        setItemView(null)
                    }}
                    style={{
                        width: 50, height: 50, borderRadius: 25, backgroundColor: ColorsBase.blue[600],
                        justifyContent: 'center', alignItems: 'center'
                    }}>
                    <Icon name="add-outline" size={30} color={"#fff"} />
                </TouchableOpacity>
            </Stack>
        </View>
    );
})


const styles2 = StyleSheet.create({
    item: {
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: ColorsBase.gray[200]
    }
});