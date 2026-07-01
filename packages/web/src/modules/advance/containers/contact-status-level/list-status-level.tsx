import { useCreateContactStatusLevelSetContext } from 'core-modules'
import { LeadLevelStatusHandleModel } from 'core-server'
import update from 'immutability-helper'
import { runInAction } from 'mobx'
import { observer } from "mobx-react"
import { useCallback } from "react"
import { useTranslation } from 'react-i18next'
import { DragableMainLevel } from '../../components/contact-status-level/dragable-mian-level-row'

interface Iprops {
    levelsData: LeadLevelStatusHandleModel[]
}

export const ListStatusLevel = observer(({ levelsData }: Iprops) => {
    const [t, i18n, ready] = useTranslation("contact-status-level");
    const { data } = useCreateContactStatusLevelSetContext()

    const moveCard = useCallback((dragIndex: number, hoverIndex: number) => {
        runInAction(() => {
            const updatedCards = update(data.levels, {
                $splice: [
                    [dragIndex, 1],
                    [hoverIndex, 0, data.levels[dragIndex]],
                ],
            });
            data.levels = updatedCards.slice()
            // data.levels = data.levels.map((el, index) => {
            //     el.sort_order = index
            //     return el
            // })
        });

    }, [data.levels])

    return (
        <div className='w-full flex flex-col'>
            {
                data.levels.map((item, index) => (
                    <DragableMainLevel
                        key={item.id}
                        index={index}
                        item={item}
                        id={item.id}
                        moveLevel={moveCard}
                    />
                ))
            }
        </div>
    )
})