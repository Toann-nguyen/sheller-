import { Row } from "../based/components/common/row"
import { Stack } from "../based/components/common/stack"
import { LeftSubMenu } from "../based/components/left-menu/sub-menu"
import { BreadCrumb } from "./Breadcrumb"
import { Header } from "./Header"
import { LeftMenu } from "./LeftMenu"

interface LayoutProps {
  showMenu: boolean;
}

export const Layout = ({ showMenu }: LayoutProps) => {
  return <div className="w-full h-[500px] flex">
    <Row className="flex w-full">
      <LeftMenu />
      <Stack className="flex w-full">
        <Header />
        <BreadCrumb />
        <Row className="w-full h-full flex ">
          {showMenu &&
            < LeftSubMenu />
          }
          <div className="h-full w-full bg-red-400">
            <span>content</span>
          </div>
        </Row>
      </Stack>
    </Row>
  </div>
}
