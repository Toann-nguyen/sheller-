import { NoteContactContext, NoteContactProvider } from "core-modules";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { HeaderNote } from "./header-note";
import { NoteContent } from "./note-content";

interface IProps {
    id?: number;
    object_type: number;
}
export const NoteContainer = observer(({ id, object_type }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    return (
        <div className="w-full h-[453px] border-b border-gray-100">
            <NoteContactProvider id={id} object_type={object_type}>
                <HeaderNote context={NoteContactContext} />
                <NoteContent context={NoteContactContext} />
            </NoteContactProvider>
        </div>
    );
})

