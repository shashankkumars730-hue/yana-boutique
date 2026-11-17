import hero from '@/assets/hero-editorial.jpg';
import clothing from '@/assets/cat-clothing.jpg';
import jewellery from '@/assets/cat-jewellery.jpg';
import lehenga from '@/assets/prod-lehenga.jpg';
import kurti from '@/assets/prod-kurti.jpg';
import coord from '@/assets/prod-coord.jpg';
import earrings from '@/assets/prod-earrings.jpg';
import bangles from '@/assets/prod-bangles.jpg';
export const media: Record<string,string> = {hero,clothing,jewellery,lehenga,kurti,coord,earrings,bangles};
export function resolveMedia(url: string) { return url.startsWith('builtin:') ? media[url.slice(8)] ?? '' : url; }
