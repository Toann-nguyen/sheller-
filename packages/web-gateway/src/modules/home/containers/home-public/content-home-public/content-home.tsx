
import { Part1Container } from "./list-part-content/part1/part1"
import { SolutionOresForYou } from "./list-part-content/part2"
import { Part3Container } from "./list-part-content/part3"
import { Part4Container } from "./list-part-content/part4"
import { Part5Container } from "./list-part-content/part5/part5"
import { Part6Container } from "./list-part-content/part6"
import { Part7Container } from "./list-part-content/part7"
import { SlickMultiPart8 } from "./list-part-content/part8/slick-multi-part8"
import { Part9Container } from "./list-part-content/part9"

export const ContentHomePublic = () => {
    return <div className=" w-full h-full flex flex-col p-0 ">
        <Part1Container />
        {/* <CarouselSlickPart1/> */}
        <Part3Container />
        <SolutionOresForYou />
        <Part4Container />
        <Part5Container />
        <Part6Container />
        <Part7Container />
        {/* <Part8Container /> */}
        <SlickMultiPart8 />
        <Part9Container />
    </div>
}