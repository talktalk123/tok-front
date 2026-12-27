import type { ReactElement } from 'react';

// The browser selects one image. WebP is a compatible fallback.
export default function ClinicPhoto({file,children}:{file:'identity28'|'home-clinic-skin-hd'|'hammer';children:ReactElement}) {
  const path = '/clinic-film/' + file;
  return <picture className="tx-photo">
    <source media="(max-width: 760px)" type="image/avif" srcSet={path+'-compact.avif'}/>
    <source type="image/avif" srcSet={path+'.avif'}/>
    {children}
  </picture>;
}
