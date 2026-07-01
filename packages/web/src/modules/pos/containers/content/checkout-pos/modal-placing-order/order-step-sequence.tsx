import { useCretateOrderProductInPosContext } from "core-modules"
import { observer } from "mobx-react"
import { OrderMenu } from "./step/order-menu"
import { OrderStep1 } from "./step/order-step-1"
import { OrderStep2 } from "./step/order-step-2"
import { OrderStep3 } from "./step/order-step-3"
import { OrderStep4 } from "./step/order-step-4"

export const OrderStepSequence = observer(() => {
    const { step } = useCretateOrderProductInPosContext();

    return (
        <div className="flex w-full flex-col h-full overflow-y-auto">
            <OrderMenu />
            {step === "order" &&
                <OrderStep1 />
            }
            {step === "shipping" &&
                <OrderStep2 />
            }
            {step === "create_order" &&
                <OrderStep3 />
            }
            {step === "payment" &&
                <OrderStep4 />
            }
        </div>
    )
})
