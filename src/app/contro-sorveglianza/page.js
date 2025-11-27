import PageWithLoading from 'src/components/page-with-loading';
import LuxurySecurityView from 'src/sections/luxury-security/view';

export const metadata = {
  title: 'Contro Sorveglianza | Bonifiche Ambientali e Comunicazioni Criptate',
  description: 'Servizi di contro sorveglianza, bonifiche ambientali, comunicazioni criptate e investigazioni private. Proteggi le tue informazioni con Oracle EP Detective Service.',
  keywords: 'contro sorveglianza, bonifiche ambientali, comunicazioni criptate, silent phone, investigazioni private, detective service, microspie, cyber security',
};

export default function CounterSurveillancePage() {
  return (
    <PageWithLoading>
      <LuxurySecurityView />
    </PageWithLoading>
  );
}
