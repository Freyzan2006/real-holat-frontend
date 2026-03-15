// shared/ui/language-switcher/LanguageSwitcher.tsx
import { useTranslation } from 'react-i18next'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu'
import { languages } from './language-switcher.data'


export const LanguageSwitcher = () => {
  const { i18n } = useTranslation()

  const current = languages.find((l) => l.code === i18n.language)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="border rounded-md px-2 py-2 text-sm flex items-center gap-2 cursor-pointer">
        <img src={current?.icon} className="w-4 h-4" />
        {current?.label}
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => i18n.changeLanguage(lang.code)}
            className={`flex items-center gap-2 ${
              i18n.language === lang.code ? "bg-accent" : ""
            }`}
          >
            <img src={lang.icon} alt={lang.label} className="w-4 h-4" />
            {lang.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}