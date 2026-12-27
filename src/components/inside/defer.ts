import type { CmsBlock, RawHtmlData, TwoColumnData } from '@/lib/cms/blocks';

// Only known versioned pictures; changes made in the CMS take precedence.
const resized:Record<string,string>={
 '/images/clinic-beauty-devices-hd.webp?v=3':'/clinic-film/clinic-beauty-devices-hd.webp',
 '/images/clinic-treatment-2026.webp?v=clinic2':'/clinic-film/clinic-treatment-2026.webp',
 '/images/clinic-chuna-room-2026.webp?v=clinic2':'/clinic-film/clinic-chuna-room-2026.webp'
};
export function belowFold(block:CmsBlock):CmsBlock{
 if(block.type==='two-column'){
  const data=block.data as TwoColumnData;
  const src=resized[data.image?.src];
  if(typeof src==='string')return {...block,data:{...data,image:{...data.image,src}}};
 }
 if(block.type!=='raw-html')return block;
 const data=block.data as RawHtmlData;
 if(!data.html?.includes('<img'))return block;
 const html=data.html.replace(/<img\b[^>]*>/gi,tag=>{
  if(!/src="\/images\/(?:clinic-herbal-anonymized\.webp\?v=clinic2|director-lee-clean\.webp\?v=2|director-jeong-hd\.webp\?v=2)"/.test(tag))return tag;
  if(/\bloading=/i.test(tag))return tag;
  return tag.replace('<img','<img loading="lazy" decoding="async"');
 });
 return {...block,data:{...data,html}};
}
