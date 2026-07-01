import { NoteContactContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ItemNote } from "src/modules/sale/components/detail-contact/tab-note/item-note";
import { IconBase, ListEmpty } from "web-components";
import { CreateNoteContainer } from "./create-note-container";

interface IProps {
    context: any;
}

export const NoteContent = observer(({ context }: IProps) => {
    const [t] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const { data } = useContext(context) as NoteContactContextType;
    const { isCreate, loading } = useContext(context) as NoteContactContextType;
    return (
        <div className="w-full h-[400px] flex ">
            <div className="w-[240px] flex-none h-full border-r border-gray-100 overflow-y-auto">
                {data?.length === 0 &&
                    <ListEmpty
                        icon={<IconBase icon='note-outline' size={'60px'} color={'#BDBDBD'} />}
                        title={t('no_note')}
                    />
                }
                {data?.length > 0 && data?.map((item, index) =>
                    <ItemNote item={item} key={Math.random()} context={context} />
                )}
                {/* {loading &&
                <div className="flex w-full h-full justify-center items-center"
                    style={{ backgroundColor: "rgba(255,255,255,0.5)" }}>
                    <Spin />
                </div>
            } */}

            </div>
            <div className="w-full h-full">
                {!isCreate && <ListEmpty
                    icon={<IconBase icon='comment-outline' size={'60px'} color={'#BDBDBD'} />}
                    title={t('select_a_note_to_view_its_contents')}
                />}
                {isCreate && <CreateNoteContainer context={context} />}
            </div>
        </div>
    )
})