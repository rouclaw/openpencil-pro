import type { UIKit } from '@/types/uikit'
import { SHADCN_KIT_DOCUMENT } from './kits/shadcn-kit'
import { SHADCN_KIT_META } from './kits/shadcn-kit-meta'
import { JEECG_KIT_DOCUMENT } from './kits/jeecg-kit'
import { JEECG_KIT_META } from './kits/jeecg-kit-meta'
import { extractComponentsFromDocument } from './kit-utils'

const shadcnKit: UIKit = {
  id: 'shadcn-ui',
  name: 'shadcn UI',
  description: 'shadcn/ui-styled components: buttons, inputs, cards, navigation, feedback, and layout primitives.',
  version: '1.0.0',
  builtIn: true,
  document: SHADCN_KIT_DOCUMENT,
  components: extractComponentsFromDocument(SHADCN_KIT_DOCUMENT, SHADCN_KIT_META),
}

const jeecgKit: UIKit = {
  id: 'jeecgboot-ui',
  name: 'JeecgBoot UI',
  description: 'Enterprise admin UI primitives inspired by JeecgBoot-Vue3 (Ant Design Vue): table, modal, upload, search form, tags.',
  version: '1.0.0',
  builtIn: true,
  document: JEECG_KIT_DOCUMENT,
  components: extractComponentsFromDocument(JEECG_KIT_DOCUMENT, JEECG_KIT_META),
}

export function getBuiltInKits(): UIKit[] {
  return [shadcnKit, jeecgKit]
}
