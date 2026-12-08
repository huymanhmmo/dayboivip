import {publishedLocationAreas} from '../locationAreas.js';
import {getAllCommunePages,getCommunesForLocation} from '../communePages.js';
import {getCommuneSeoMeta} from '../../utils/geoCommunes.js';
import {locations} from '../locations.js';
import {localPath,englishNames,makeVenue,cleanCopy} from './common';
import {makeRegionSite,globalDirectory} from './navigation';
import {regionFaqs} from './faq';
import {makeRegionSchema} from './schema';
import {communePracticalNotes} from './communeNotes';
import type {RegionPageData} from './types';
export function areaPaths(lang:'vi'|'en'){
  const communes=getAllCommunePages(),keys=new Set(communes.map(c=>c.parentSlug+'/'+c.slug));
  const toPath=(item:any,isCommune:boolean)=>({params:{location:localPath(item.parentSlug,undefined,lang).split('/').filter(Boolean).at(-1),area:item.slug},props:{...(isCommune?{commune:item}:{area:item}),isCommune}});
  return [...publishedLocationAreas.filter(a=>!keys.has(a.parentSlug+'/'+a.slug)).map(a=>toPath(a,false)),...communes.map(c=>toPath(c,true))];
}
const formatDistance=(km:unknown,en:boolean)=>typeof km==='number'&&Number.isFinite(km)?(en?`~${km.toFixed(1)} km`:`khoảng ${km.toFixed(1).replace('.',',')} km`):'';
function dynamicCommuneGuide(source:any,name:string,parentName:string,rawVenues:any[],nearbyOnly:boolean,previous:string[],lang:'vi'|'en'){
  const en=lang==='en';
  const validPrev=previous.filter((p:string)=>p&&!/không sáp nhập/i.test(p));
  const adminCenter=source.administrativeCenter&&!/đang cập nhật/i.test(String(source.administrativeCenter))?String(source.administrativeCenter):'';
  const areaVal=typeof source.areaKm2==='number'&&source.areaKm2>0?Number(source.areaKm2).toLocaleString(en?'en-US':'vi-VN',{maximumFractionDigits:1})+' km²':'';
  const v1=rawVenues[0],v2=rawVenues[1];
  const d1=v1?formatDistance(v1.distanceKm,en):'',d2=v2?formatDistance(v2.distanceKm,en):'';
  if(en){
    const prevText=validPrev.length?` (formed from ${validPrev.slice(0,4).join(', ')}${validPrev.length>4?', and adjoining units':''})`:'';
    const areaMeta=[areaVal?`covering ${areaVal}`:'',adminCenter?`with its administrative office near ${adminCenter}`:''].filter(Boolean).join(' ');
    const nearestSummary=v1?`${v1.name}${d1?` (${d1})`:''}${v2?` and ${v2.name}${d2?` (${d2})`:''}`:''}`:'neighboring provincial facilities';
    const advice=nearbyOnly
      ?`${name}${prevText}${areaMeta?`, ${areaMeta},`:''} in ${parentName} does not yet have a registered permanent pool inside the boundary. Learners typically start with the nearest documented options: ${nearestSummary}. Confirm opening seasons, coach access, and lane availability before traveling.`
      :`${name}${prevText}${areaMeta?`, ${areaMeta},`:''} in ${parentName} includes local directory coverage anchored by ${nearestSummary}. Compare indoor vs. outdoor formats, resident access policies, and listed teacher contacts before arranging lessons.`;
    const notes=[
      {label:nearbyOnly?'Closest reference venues':'Key local listings',value:v1?`${v1.name} (${v1.address||parentName})${d1?` — ${d1} away`:''}${v2?`; backup option: ${v2.name}${d2?` (${d2})`:''}`:''}.`:`Check neighboring districts in ${parentName} or seasonal municipal learn-to-swim programs.`},
      {label:'Area & boundary context',value:`${validPrev.length?`Previous area names: ${validPrev.join(', ')}. `:''}${areaVal?`Area: ${areaVal}. `:''}${adminCenter?`Center landmark: ${adminCenter}.`:''}`.trim()||`${name}, ${parentName}.`},
      {label:nearbyOnly?'Practical travel tip':'Confirm before booking',value:nearbyOnly?'For commutes over 10–15 km, ask instructors about 60–90 minute weekend sessions and check summer portable pools at nearby schools.':'Separate the facility admission ticket from private coaching tuition, and verify whether outside coaches may teach at residential or hotel pools.'}
    ];
    return {advice,notes,leadExtra:v1&&nearbyOnly?` Closest listed option: ${v1.name}${d1?` (${d1})`:''}.`:''};
  }
  const prevText=validPrev.length?` (hợp nhất từ ${validPrev.slice(0,4).join(', ')}${validPrev.length>4?' và khu vực giáp ranh':''})`:'';
  const areaMeta=[areaVal?`diện tích khoảng ${areaVal}`:'',adminCenter?`trụ sở hành chính tại ${adminCenter}`:''].filter(Boolean).join(', ');
  const nearestSummary=v1?`${v1.name}${d1?` (${d1})`:''}${v2?` và ${v2.name}${d2?` (${d2})`:''}`:''}`:`các bể bơi trung tâm tại ${parentName}`;
  const advice=nearbyOnly
    ?`${name}${prevText}${areaMeta?`, ${areaMeta},`:''} thuộc ${parentName} hiện chưa ghi nhận hồ bơi dịch vụ cố định trong địa bàn. Học viên khu vực này thường tham khảo các địa điểm gần nhất gồm ${nearestSummary}, kết hợp kiểm tra thêm bể lắp ghép phổ cập mùa hè tại trường học địa phương.`
    :`${name}${prevText}${areaMeta?`, ${areaMeta},`:''} thuộc ${parentName} hiện đã có điểm tập bơi trong danh bạ với lựa chọn tiêu biểu là ${nearestSummary}. Phụ huynh và người học nên đối chiếu loại hình bể (trong nhà/ngoài trời, công cộng hay nội khu) và hỏi riêng đầu mối giáo viên trước buổi đầu.`;
  const notes=[
    {label:nearbyOnly?'Địa điểm lân cận ưu tiên':'Hồ bơi nổi bật theo hồ sơ',value:v1?`${v1.name} — ${v1.address||parentName}${d1?` (cách tâm địa bàn ${d1})`:''}${v2?`; dự phòng thêm ${v2.name}${d2?` (${d2})`:''}`:''}.`:`Tham khảo danh bạ toàn ${parentName} hoặc lớp phổ cập bơi trường học theo mùa.`},
    {label:'Thông tin địa giới & sáp nhập',value:`${validPrev.length?`Gắn với tên gọi cũ: ${validPrev.join(', ')}. `:''}${areaVal?`Quy mô: ${areaVal}. `:''}${adminCenter?`Trung tâm hành chính: ${adminCenter}.`:''}`.trim()||`Thuộc địa bàn ${parentName}.`},
    {label:nearbyOnly?'Gợi ý sắp xếp lịch học':'Lưu ý xác nhận trước khi học',value:nearbyOnly?'Nếu di chuyển trên 10–15 km, có thể hẹn HLV học ca 60–90 phút cuối tuần và ưu tiên rèn kỹ năng nổi tự cứu, đứng nước cho trẻ em.':'Xác nhận rõ giờ mở cửa theo mùa, vé lượt/vé tháng với quầy vé và học phí dạy kèm riêng với giáo viên phụ trách.'}
  ];
  return {advice,notes,leadExtra:v1&&nearbyOnly?` Điểm gần nhất theo dữ liệu là ${v1.name}${d1?` (${d1})`:''}.`:''};
}

export function buildAreaPage(input:{area?:any;commune?:any;isCommune?:boolean},lang:'vi'|'en'='vi'):RegionPageData {
  const en=lang==='en',isCommune=!!input.isCommune,source=isCommune?input.commune:input.area;
  const parent=locations.find(l=>l.slug===source.parentSlug);
  const parentName=en?(englishNames[source.parentName]||source.parentName):source.parentName;
  const name=en?(isCommune?`${source.name} ${source.type==='xã'?'Commune':source.type==='phường'?'Ward':'Special Zone'}`:source.name):(isCommune?source.fullName:source.name);
  const nearbyOnly=isCommune&&!source.hasVenues;
  const rawVenues=isCommune?(source.hasVenues?source.directVenues:source.nearbyVenues):source.category.venues;
  const venues=rawVenues.map((v,i)=>makeVenue({...v,provinceSlug:source.parentSlug},i,source.parentName,lang));
  const viSeo=isCommune?getCommuneSeoMeta(source,new Date().getFullYear()):null;
  const titleBase=`Học Bơi ${source.seoPlace}: Bể Bơi & Lớp Học`;
  const enTitles=[`Swimming Lessons & Pools in ${source.name}, ${parentName}`,`Swimming Pools & Local Lessons in ${source.name}, ${parentName}`,`Swimming in ${source.name}, ${parentName}: Pools & Lessons`,`Swimming in ${source.name}: Pools, Teachers & Local Guide`];
  const title=en?(enTitles.find(t=>t.length>=45&&t.length<=65)||enTitles[0]):(viSeo?.title||(titleBase.length<38?`${titleBase} Theo Khu Vực`:titleBase.length<45?`${titleBase} Gần Bạn`:titleBase));
  const descBase=`Tìm lớp học bơi, giáo viên và bể bơi tại ${source.seoPlace}. So sánh ${venues.length} địa điểm, cách liên hệ, đối tượng phù hợp và lưu ý cần biết trước khi đăng ký.`;
  const description=en?`Find swimming pools and lesson providers serving ${source.name}, ${parentName}. Compare addresses, named teachers and access conditions before arranging lessons.`:(viSeo?.description||(descBase.length<145?descBase+' Xem trước khi đăng ký.':descBase));
  const previous=(isCommune?source.previous||[]:source.nearbyAreas||[]).filter((p:string)=>p&&!/không sáp nhập/i.test(p));
  const explicitNote=isCommune?communePracticalNotes[`${source.parentSlug}/${source.slug}`]?.[lang]:undefined;
  const dynamicGuide=isCommune&&!explicitNote?dynamicCommuneGuide(source,name,parentName,rawVenues,nearbyOnly,previous,lang):null;
  const firstV=rawVenues[0];const firstD=firstV?formatDistance(firstV.distanceKm,en):'';
  const highlightVenue=firstV?`${firstV.name}${firstD?` (${firstD})`:''}`:'';
  const related=isCommune?getCommunesForLocation(source.parentSlug).filter(c=>c.slug!==source.slug).slice(0,9).map(c=>({label:en?c.name:c.fullName,href:localPath(source.parentSlug,c.slug,lang),hasVenues:c.hasVenues,description:en?(c.hasVenues?'Local listings':'Nearby options'):(c.hasVenues?'Có thông tin địa điểm':'Tham khảo khu vực')})):(source.relatedSlugs||[]).map(slug=>publishedLocationAreas.find(a=>a.parentSlug===source.parentSlug&&a.slug===slug)).filter(Boolean).map(a=>({label:a.name,href:localPath(a.parentSlug,a.slug,lang),description:en?'Area guide':'Hướng dẫn địa phương'}));
  const page:Omit<RegionPageData,'site'|'schema'>={lang,level:isCommune?'commune':'area',id:source.parentSlug+'/'+source.slug,name,shortName:source.name,parentName,title,description,
    canonical:'https://dayboi.vip'+localPath(source.parentSlug,source.slug,lang),noindex:false,
    alternateUrl:localPath(source.parentSlug,source.slug,en?'vi':'en'),
    breadcrumbs:[{label:en?'Home':'Trang chủ',href:en?'/en/':'/'},{label:en?'Locations':'Toàn quốc',href:globalDirectory(lang)},{label:parentName,href:localPath(source.parentSlug,undefined,lang)},{label:name}],
    image:parent?.image||source.parentImage||'/images/hero-swimming.webp',eyebrow:en?'YOUR LOCAL SWIMMING GUIDE':'CÙNG BẠN TÌM NƠI HỌC BƠI',
    lead:nearbyOnly?(en?`The current directory has no pool listing within ${source.name}.${dynamicGuide?.leadExtra||''} Explore nearby options and contact the named teachers or operators before choosing where to learn.`:`Dữ liệu hiện có chưa ghi nhận hồ bơi trong địa bàn ${name}.${dynamicGuide?.leadExtra||''} Bạn có thể tham khảo các địa điểm lân cận và trao đổi trực tiếp với giáo viên, đơn vị phụ trách trước khi chọn nơi học.`):(en?`Find pools and swimming lessons serving ${source.name}, ${parentName}. Compare access and contact each listed teacher or operator directly.`:`Khám phá hồ bơi và nơi dạy bơi tại ${name}, ${source.parentName}. Xem địa chỉ, điều kiện sử dụng và liên hệ đúng giáo viên hoặc đơn vị phụ trách từng địa điểm.`),
    reviewedAt:source.reviewedAt||'',venues,nearbyOnly,groups:[],communes:[],related,providers:[],previous,
    localAdvice:cleanCopy(explicitNote?.advice||dynamicGuide?.advice||source.localAdvice||source.audienceFocus||''),
    localNotes:explicitNote?.notes||dynamicGuide?.notes,
    faqs:regionFaqs(name,venues.length,nearbyOnly,isCommune?previous:[],lang,highlightVenue),
  };
  const site=makeRegionSite(page,localPath(source.parentSlug,undefined,lang));
  const result={...page,site};return {...result,schema:makeRegionSchema(result)};
}
