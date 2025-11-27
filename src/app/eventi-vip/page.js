import PageWithLoading from 'src/components/page-with-loading';
import { EventiView } from 'src/sections/eventi/view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Eventi VIP | Oracle Executive Protection',
  description: 'Security Management per eventi VIP ed esclusivi. Protezione discreta per matrimoni di lusso, summit aziendali, gala e cerimonie private.',
  keywords: 'eventi vip sicurezza, protezione vip eventi, security management eventi esclusivi, matrimoni lusso sicurezza',
};

export default function EventiVipPage() {
  return (
    <PageWithLoading>
      <EventiView />
    </PageWithLoading>
  );
}
