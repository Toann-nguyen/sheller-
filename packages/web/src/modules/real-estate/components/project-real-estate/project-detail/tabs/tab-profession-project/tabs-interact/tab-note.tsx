import { HeaderNote } from "./tab-note/header-note"
import { NoteContent } from "./tab-note/note-content"

export const TabNotes = () => {
  return (
    <div className="flex flex-col w-full">
      <HeaderNote />
      <NoteContent />
    </div>
  )
}
