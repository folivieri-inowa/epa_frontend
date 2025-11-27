import PageWithLoading from 'src/components/page-with-loading';
import { EventiView } from 'src/sections/eventi/view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Eventi | Oracle Executive Protection',
  description: 'Proteggiamo i tuoi ospiti, il tuo evento e la tua reputazione. Servizi di sicurezza per eventi di lusso, matrimoni esclusivi, summit aziendali e gala.',
  keywords: 'eventi sicurezza, protezione vip eventi, security management eventi, matrimoni lusso sicurezza, gala summit sicurezza oracle',
};

export default function EventiPage() {
  return (
    <PageWithLoading>
      <EventiView />
    </PageWithLoading>
  );
}
