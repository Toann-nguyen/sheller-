import { observer } from "mobx-react";
import { CreateMiningApprosalContent } from "src/modules/real-estate/containers/mining-approsal/create-mining-approsal/create-mining-approsal-content";
import { FooterCreateMiningApprosal } from "src/modules/real-estate/containers/mining-approsal/create-mining-approsal/footer-create-mining-approsal";
import { HeaderCreateMiningApprosal } from "src/modules/real-estate/containers/mining-approsal/create-mining-approsal/header-create-mining-approsal";

export const CreateMiningApprosalContainer = observer(() => {
  return (
    <div>
      <HeaderCreateMiningApprosal />
      <CreateMiningApprosalContent />
      <FooterCreateMiningApprosal />
    </div>
  )
})
