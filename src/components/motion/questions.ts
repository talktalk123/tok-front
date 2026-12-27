import type { CmsBlock, FaqData } from '@/lib/cms/blocks';
import extra from './extra.json';

// Insert only into an existing matching section, never write to the CMS.
export function withQuestions(block:CmsBlock,slug:string):CmsBlock {
  if(block.type!=='faq'||(slug!=='chuna'&&slug!=='car-accident')) return block;
  const data=block.data as FaqData;
  const target=slug==='chuna'?'추나요법은 어떤 방식으로 진행하나요?':'교통사고 후 한의원 진료를 받으려면 무엇을 준비해야 하나요?';
  const index=data.items.findIndex(v=>v.q===target);
  if(index<0)return block;
  const insert=(slug==='chuna'?extra.pain:extra.car).filter(v=>!data.items.some(a=>a.q===v.q));
  return {...block,data:{...data,items:[...data.items.slice(0,index+1),...insert,...data.items.slice(index+1)]}};
}
