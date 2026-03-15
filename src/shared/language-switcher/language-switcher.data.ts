import engIcon from '../../../public/flag-eng.svg'
import uzIcon from '../../../public/flag-uzbekistan.svg'
import rusIcon from '../../../public/flag-russia.svg'

export const languages = [
  { code: 'ru', label: 'Русский', icon: rusIcon },
  { code: 'en', label: 'English', icon: engIcon },
  { code: 'uz', label: "O'zbek", icon: uzIcon },
]

export type Language = {
  code: string
  label: string
  icon: string
}