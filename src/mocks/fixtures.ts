import type {Showcase,Tile,Flower} from '@/features/catalog/model';
import {sampleOptions,sampleDays} from './options';
// Local, provisional design examples; these values are not statements of stock or service.
function tile(slug:string,title:string,photo:string):Tile{return {slug,title,photo}}
const occasions=[tile('birthday','تولد','tulips'),tile('love','عاشقانه','ruby'),tile('anniversary','سالگرد','garden'),tile('congratulations','تبریک','sun'),tile('thanks','قدردانی','lilac'),tile('sympathy','تسلیت','snow')];
const categories=[tile('bouquets','دسته گل','sorbet'),tile('roses','گل رز','rose'),tile('tulips','گل لاله','spring'),tile('arrangements','گل‌آرایی','ribbon')];
function flower(slug:string,title:string,alt:string,caption:string,category:string,color:string,events:string,displayRial:number):Flower{
 return {...tile(slug,title,slug),alt,caption,category,color,displayRial,occasions:events.split(' '),options:sampleOptions(category)};
}
export const fixtures:Showcase={get days(){return sampleDays()},occasions,categories,districts:[
 {slug:'vanak',label:'ونک',unavailable:['ruby']},{slug:'niavaran',label:'نیاوران',unavailable:['sorbet','spring']},{slug:'pasdaran',label:'پاسداران',unavailable:[]},{slug:'saadat-abad',label:'سعادت‌آباد',unavailable:['ribbon']}
],flowers:[
 flower('sorbet','دسته گل شفق','گل‌های هلویی و سفید در کاغذ روشن','رنگ گرم گل‌های هلویی در کنار سفید و برگ‌های سبز، انتخابی برای یک تبریک صمیمانه.','bouquets','هلویی','birthday congratulations thanks',18500000),
 flower('rose','رز صورتی مهتاب','دسته رزهای صورتی روشن در پوشش تیره','رزهای صورتی روشن با لبه‌های سفید و پوشش تیره برای یک روز دونفره.','roses','صورتی','birthday love anniversary',22400000),
 flower('spring','لاله‌های بهاری','دسته‌ای از لاله‌های زرد، سفید و صورتی','لاله‌های رنگارنگ با ساقه‌های سبز و کشیده؛ هدیه‌ای شاد برای شروعی تازه.','tulips','چندرنگ','birthday thanks congratulations',16300000),
 flower('ribbon','گلدان نازگل','گل‌های صورتی و سفید در گلدان با روبان صورتی','ترکیبی ظریف از گل‌های روشن و برگ‌های سبز برای روی میز.','arrangements','صورتی','birthday love thanks anniversary',24800000),
 flower('lilac','دسته گل رؤیا','گل‌های صورتی و سفید با برگ‌های سبز','دسته‌گلی با رنگ‌های ملایم برای گفتن یک خسته نباشید از ته دل.','bouquets','صورتی','thanks anniversary congratulations',19200000),
 flower('ruby','رز سرخ انار','رزهای قرمز تیره با برگ‌های سبز','رزهای مخملی به رنگ قرمز عمیق برای پیامی کوتاه و عاشقانه.','roses','قرمز','love anniversary',26100000),
 flower('snow','لاله سفید برفی','لاله‌های سفید با برگ‌های سبز','ترکیب سادهٔ سفید و سبز برای ابراز همدلی و همراهی.','tulips','سفید','sympathy thanks',14800000),
 flower('mist','گلدان نسیم','گل‌های روشن و شاخه‌های نازک در گلدان شیشه‌ای','چیدمانی با شاخه‌های ظریف و رنگ‌های آرام روی میز کنار پنجره.','arrangements','هلویی','thanks congratulations',23500000),
 flower('sun','رز نارنجی آفتاب','یک دسته رز نارنجی باز و غنچه','رنگ گرم نارنجی، انتخابی پرانرژی برای جشن تولد و شروع یک کار تازه.','roses','نارنجی','birthday congratulations',20400000),
 flower('yellow','لاله زرد خورشید','لاله‌های زرد با برگ‌های بلند','لاله‌های زرد برای روزهایی که می‌خواهی بی‌مناسبت کسی را شاد کنی.','tulips','زرد','birthday thanks',15400000),
 flower('bride','دسته گل پیوند','دسته‌گل کوچک با رزهای روشن و شاخه‌های ظریف','ترکیب ظریف صورتی و کرم برای جشن‌های کوچک و صمیمی.','bouquets','صورتی','love anniversary congratulations',28500000),
 flower('silk','دسته گل حریر','رزهای کرم و یاسی در کنار سبزه‌ها','رنگ‌های خنثی و گلبرگ‌های روشن برای همراهی در روزهای سخت.','bouquets','کرم','sympathy anniversary',21500000)
]};
