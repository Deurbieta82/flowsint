import { Check, Languages } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { changeLanguage } from '@/i18n'
import { SUPPORTED_LANGUAGES, normalizeLanguage, type SupportedLanguage } from '@/i18n/language'

const LANGUAGE_LABEL_KEYS: Record<SupportedLanguage, string> = {
  en: 'language.english',
  it: 'language.italian'
}

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation()
  const current = normalizeLanguage(i18n.language)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div>
          <Button variant="ghost" className="h-6 gap-1 px-2" size="sm">
            <Languages className="h-[1.2rem] w-[1.2rem] opacity-60" />
            <span className="text-xs uppercase opacity-60">{current}</span>
            <span className="sr-only">{t('preferences.language')}</span>
          </Button>
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {SUPPORTED_LANGUAGES.map((language) => (
          <DropdownMenuItem
            key={language}
            onClick={() => changeLanguage(language)}
            className="justify-between gap-4"
          >
            {t(LANGUAGE_LABEL_KEYS[language])}
            {language === current && <Check className="h-4 w-4" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
