import type { MetadataRoute } from 'next';
export default function manifest(): MetadataRoute.Manifest{
return {name:'CareerWithRaaj',short_name:'CareerWithRaaj',start_url:'/',display:'standalone',background_color:'#FFFFFF',theme_color:'#0B5FFF',icons:[{src:'/favicon.ico',sizes:'any',type:'image/x-icon'}]};
}
