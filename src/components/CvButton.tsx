import { cvDownloadName, cvPdfPath } from '../data/site';
import { useTexts } from '../i18n';
import { Button } from './ds';

export function CvButton() {
  const t = useTexts();
  return (
    <Button as="a" size="lg" variant="secondary" href={cvPdfPath} download={cvDownloadName}>
      {t.ui.downloadCv}
    </Button>
  );
}
