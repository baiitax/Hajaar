import type {Metadata} from 'next';import localFont from 'next/font/local';import './globals.css';import {BagDropProvider} from '@/components/motion/BagDropProvider';
const editorial=localFont({src:[{path:'../../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-normal.woff2',weight:'400'},{path:'../../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2',weight:'500'},{path:'../../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2',weight:'600'}],variable:'--font-editorial',display:'swap'});
const interfaceFont=localFont({src:[{path:'../../node_modules/@fontsource/dm-sans/files/dm-sans-latin-400-normal.woff2',weight:'400'},{path:'../../node_modules/@fontsource/dm-sans/files/dm-sans-latin-500-normal.woff2',weight:'500'},{path:'../../node_modules/@fontsource/dm-sans/files/dm-sans-latin-600-normal.woff2',weight:'600'},{path:'../../node_modules/@fontsource/dm-sans/files/dm-sans-latin-700-normal.woff2',weight:'700'}],variable:'--font-interface',display:'swap'});
const siteTitle='HAJAAR | The Saharan Atelier';
const siteDescription='Discover HAJAAR collections inspired by Nigerian textile craft. Explore distinctive pieces, the lookbook and stories behind the designs.';
// Existing HAJAAR product photography, hosted on the official catalog domain.
const shareImage='https://hajaar.com/wp-content/uploads/2026/09/AAA.jpeg';
export const metadata:Metadata={
 title:siteTitle,
 description:siteDescription,
 applicationName:'HAJAAR',
 manifest:'/manifest.json',
 openGraph:{type:'website',siteName:'HAJAAR',title:siteTitle,description:siteDescription,images:[{url:shareImage,alt:'A HAJAAR look in indigo and white textiles'}]},
 twitter:{card:'summary_large_image',title:siteTitle,description:siteDescription,images:[{url:shareImage,alt:'A HAJAAR look in indigo and white textiles'}]}
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body className={`${editorial.variable} ${interfaceFont.variable}`}><BagDropProvider>{children}</BagDropProvider></body></html>}
