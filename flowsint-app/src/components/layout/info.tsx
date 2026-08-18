import { memo } from 'react'
import { HelpCircle } from 'lucide-react'
import { Trans, useTranslation } from 'react-i18next'
import { Dialog, DialogContent, DialogTrigger } from '../ui/dialog'
import { Button } from '../ui/button'

// Maps the <strong> markup kept inside the translation values.
const boldComponents = { strong: <strong /> }

const InfoDialog = () => {
  const { t } = useTranslation()

  return (
    <>
      <Dialog>
        <DialogTrigger asChild>
          <div>
            <Button variant="ghost" size="sm" className="h-6 gap-1 text-xs">
              <HelpCircle className="h-3 w-3 opacity-60" />
            </Button>
          </div>
        </DialogTrigger>
        <DialogContent className="sm:max-w-2xl">
          <div className="p-2">
            <div className="p-2 text-sm space-y-4 overflow-y-auto max-h-[80vh]">
              <h2 className="text-base font-semibold flex items-center gap-2">
                {t('about.title')}
              </h2>
              <p>
                <Trans i18nKey="about.intro" components={boldComponents} />
              </p>

              <p>
                <Trans i18nKey="about.intro2" components={boldComponents} />
              </p>

              <h3 className="font-semibold">{t('about.whatItDoesTitle')}</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  <Trans i18nKey="about.whatItDoes1" components={boldComponents} />
                </li>
                <li>
                  <Trans i18nKey="about.whatItDoes2" components={boldComponents} />
                </li>
                <li>
                  <Trans i18nKey="about.whatItDoes3" components={boldComponents} />
                </li>
                <li>
                  <Trans i18nKey="about.whatItDoes4" components={boldComponents} />
                </li>
              </ul>

              <h3 className="font-semibold">{t('about.whyUseTitle')}</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  <Trans i18nKey="about.whyUse1" components={boldComponents} />
                </li>
                <li>
                  <Trans i18nKey="about.whyUse2" components={boldComponents} />
                </li>
                <li>
                  <Trans i18nKey="about.whyUse3" components={boldComponents} />
                </li>
              </ul>

              <h3 className="font-semibold">{t('about.useCasesTitle')}</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  <Trans i18nKey="about.useCases1" components={boldComponents} />
                </li>
                <li>
                  <Trans i18nKey="about.useCases2" components={boldComponents} />
                </li>
                <li>
                  <Trans i18nKey="about.useCases3" components={boldComponents} />
                </li>
                <li>
                  <Trans i18nKey="about.useCases4" components={boldComponents} />
                </li>
                <li>
                  <Trans i18nKey="about.useCases5" components={boldComponents} />
                </li>
              </ul>

              <p>
                <Trans i18nKey="about.closing" components={boldComponents} />
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default memo(InfoDialog)
