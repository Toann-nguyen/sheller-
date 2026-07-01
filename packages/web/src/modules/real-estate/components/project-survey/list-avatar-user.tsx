import { getColorFromId } from "core-common";
import { IUser } from "core-model";
import { observer } from "mobx-react";

interface Props {
  list?: IUser[]
}

export const ListAvatarUser = observer(({ list }: Props) => {
  return (
    <div className="h-6 min-w-[20px] relative">
      {list?.map((item, i) => (
        <div
          key={i}
          style={{ backgroundColor: getColorFromId(item.id || 1) }}
          className="w-6 h-6 rounded-full top-0 left-0 absolute text-white flex-none justify-center items-center flex">
          <span className="font-medium text-lmd">{item.fullname?.charAt(0).toLocaleUpperCase()}</span>
        </div>
      ))}
    </div>
  )

})
