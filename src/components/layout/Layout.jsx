import { Outlet, useLocation } from 'react-router';
import AppNavbar from './AppNavbar';
import AppFooter from './AppFooter';
import ChatWidget from '../chat/ChatWidget';
import { useEffect } from 'react';

function Layout() {
  const location = useLocation();
  const { hash, key, pathname } = location;

  useEffect(() => {
    if (hash) {
      /* metodo del DOM per cercare l'elemento che serve con hash (es. #richiesta) */
      const elemento = document.getElementById(hash.slice(1));

      if (elemento) {
        /* porta l'elemento in vista nella pagina */
        elemento.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      /* se non c'è hash: lo scroll riparte da in cima alla pagina */
      window.scroll({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash, key]); /* key cambia ad ogni navigazione anche nella stessa pagina. */

  return (
    <>
      <AppNavbar />
      <main>
        <Outlet />
      </main>
      <AppFooter />
      <ChatWidget />
    </>
  );
}

export default Layout;
