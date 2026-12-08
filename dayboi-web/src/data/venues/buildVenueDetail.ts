import {venueCatalog,venueKey} from './catalog.js';
import {venueEnrichments} from './venueEnrichments';
import {getAllCommunePages} from '../communePages.js';
import {getPublishedAreaUrl} from '../locationAreas.js';
import {courseLinks,cleanCopy,mapsSearch} from '../locality/common';
import {swimmingTechniques} from '../swimmingResources';
import {makeCourses,sharedPreparation,sharedTuition} from '../pool-detail/shared';
import type {PoolDetailData,PoolPhoto} from '../poolDetailTypes';
import type {LocalSiteConfig} from '../locality/types';

const communes=getAllCommunePages();
const photoLabels:Record<string,string>={community:'Minh họa không gian tập bơi',residential:'Minh họa hồ nội khu cư dân',garden:'Minh họa hồ trong khuôn viên nghỉ dưỡng'};
const shorten=(text:string,max:number)=>text.length<=max?text:text.slice(0,max-1).replace(/\s+\S*$/,'')+'…';
function metadata(name:string,province:string){
  const candidates=[`Học bơi tại ${name}: Địa chỉ & liên hệ`,`Học bơi ${name}: Hồ bơi & giáo viên`,`${name}: Địa chỉ, giáo viên & học bơi`,`${name}: Hướng dẫn học bơi tại ${province}`];
  const title=candidates.find(s=>s.length>=45&&s.length<=65)||shorten(candidates[0],65);
  const short=shorten(name,58);
  const base=`Tìm hiểu ${short}: địa chỉ, điều kiện sử dụng hồ và liên hệ giáo viên theo dữ liệu hiện có. Xem các khoản cần hỏi trước khi sắp xếp học bơi.`;
  return {title,description:base.length>170?base.slice(0,167).replace(/\s+\S*$/,'')+'…':base};
}
export function buildVenueDetail(venue:any):PoolDetailData {
  const residential=/nội khu|cư dân|chung cư|residen/i.test([venue.type,venue.access,venue.entityType,venue.category].join(' '));
  const garden=/resort|khách sạn|hotel|khu du lịch|nghỉ dưỡng/i.test(venue.name+' '+venue.access);
  const kind=residential?'residential':garden?'garden':'community';
  const imageBase=`/images/pool-detail/illustrations/${kind}-pool`;
  const hero:PoolPhoto&{mobileSrc:string}={src:imageBase+'.webp',mobileSrc:imageBase+'-mobile.webp',width:1600,height:900,illustration:true,kind:'illustration',label:'Ảnh minh họa',alt:photoLabels[kind]+'; không phải ảnh thực tế '+venue.name,caption:'Ảnh minh họa dùng chung để giới thiệu nhu cầu học bơi, không xác nhận hình dáng, tiện ích hay tình trạng vận hành của '+venue.name+'.'};
  const direct=venue.targetCommunes.length===1?communes.find(c=>c.parentSlug===venue.provinceSlug&&c.slug===venue.targetCommunes[0]):null;
  const categoryHref=venue.categoryLabel?getPublishedAreaUrl(venue.provinceSlug,venue.category):null;
  const areaHref=direct?`/${venue.provinceSlug}/${direct.slug}/`:categoryHref||venue.provinceHref;
  const areaName=direct?.fullName||(categoryHref?venue.categoryLabel.replace(/^Khu vực /,''):venue.provinceName);
  const related=venueCatalog.filter(v=>v.id!==venue.id&&v.provinceSlug===venue.provinceSlug).sort((a,b)=>{
    const rank=(v:any)=>(v.targetCommunes.some((s:string)=>venue.targetCommunes.includes(s))?2:0)+(v.category===venue.category?1:0);
    return rank(b)-rank(a);
  }).slice(0,3);
  const courses=makeCourses(venue.name,residential).map(c=>({...c,href:c.href==='#dang-ky'?'#lien-he-dia-diem':c.href}));
  const map=mapsSearch(`${venue.name}, ${venue.address||venue.provinceName}`);
  const links=related.map(v=>({label:v.name,href:v.detailHref,description:v.address,icon:'swim'}));
  const site:LocalSiteConfig={id:venue.provinceSlug,name:areaName,parentName:areaHref===venue.provinceHref?'Việt Nam':venue.provinceName,hubHref:areaHref,parentHref:venue.provinceHref,lang:'vi',
    listingHref:venue.provinceHref+'#dia-diem',mapsHref:map,actionLabel:'Giáo viên & liên hệ',actionHref:'#lien-he-dia-diem',
    venueLinks:[{label:venue.name,href:venue.detailHref,description:venue.address,icon:'swim'},...links],courseLinks:courseLinks('vi'),nearby:[{label:'Danh bạ '+venue.provinceName,href:venue.provinceHref}],
    navigation:[{label:'Khu vực',href:areaHref,icon:'pin'},{label:'Địa điểm',icon:'swim',sections:[{title:venue.provinceName,links}],more:{label:'Tất cả hồ trong khu vực',href:venue.provinceHref+'#dia-diem'}},{label:'Chương trình',href:'#khoa-hoc',icon:'people'},{label:'Kỹ thuật bơi',href:'#ky-thuat-boi',icon:'wave'},{label:'Chi phí',href:'#hoc-phi',icon:'ticket'},{label:'Giáo viên',href:'#lien-he-dia-diem',icon:'people'}],
  };
  const sourceNotes=venue.sourceLinks.filter((url:string)=>!url.startsWith('https://dayboi.vip'+venue.detailHref)).map((url:string)=>({title:new URL(url).hostname.replace(/^www\./,''),url,note:'Đường dẫn có trong hồ sơ địa điểm. Nội dung và thông tin liên hệ cần xác nhận lại với đơn vị công bố.'}));
  const sources=[{title:'Dữ liệu danh bạ '+venue.provinceName,url:venue.provinceHref,note:'Biên tập từ danh sách địa phương hiện có của website; không phải xác nhận khảo sát tại hồ.'},...sourceNotes];
  const accessNote=residential?'Đây là địa điểm có thông tin hồ nội khu. Cần kiểm tra quyền sử dụng, khách đi cùng và quy định tiếp nhận giáo viên bên ngoài; không mặc định nhận khách ngoài hoặc đang mở lớp.':'Xác nhận hồ còn hoạt động, khung giờ nhận khách, vé sử dụng và quy định tiếp nhận giáo viên trước khi đến. Thông tin liên hệ không xác nhận đang có lớp mở.';
  const alternateAddresses=[...new Set(venue.sourceRecords.map((r:any)=>r.address).filter((s:string)=>s&&venueKey(s)!==venueKey(venue.address)))];
  const custom=venueEnrichments[venue.id];
  const featureBlob=[venue.name,venue.access,venue.environment,venue.services,venue.type].filter(Boolean).join(' ');
  const isFourSeason=/bốn mùa|4 mùa|nước ấm|nước nóng|gia nhiệt|heat/i.test(featureBlob);
  const isSaltOrOzone=/muối|ozone|ion|uv/i.test(featureBlob);
  const is50m=/50m|olympic|thi đấu/i.test(featureBlob);
  const isKidsSchool=/aqua-tots|baby fish|australia swim|trường bơi chuyên biệt/i.test(featureBlob);
  const isPublicCenter=/công lập|tdtt|vhtt|thanh thiếu nhi|trung tâm thể thao|đại học|học viện/i.test(featureBlob);
  const validPrev=direct&&Array.isArray(direct.previous)?direct.previous.filter((p:string)=>p&&!/không sáp nhập/i.test(p)):[];
  const localityContext=direct?`${direct.fullName}, ${venue.provinceName}${validPrev.length?` (liên quan khu vực cũ: ${validPrev.slice(0,4).join(', ')})`:''}`:`${areaName}, ${venue.provinceName}`;
  const fallbackPoolText=related[0]?` Nếu lịch tại đây chưa khớp, bạn có thể tham khảo thêm ${related[0].name} trong cùng khu vực.`:'';
  const autoSuitability=isKidsSchool
    ?`${venue.name} hướng tới nhóm trẻ nhỏ và học viên mới làm quen nước với quy trình kiểm soát nhiệt độ và sĩ số nhóm riêng biệt.`
    :residential
    ?`${venue.name} phù hợp trước hết cho cư dân nội khu${direct?` tại ${direct.fullName}`:''} hoặc học viên có người bảo lãnh hợp lệ muốn tập kèm riêng trong không gian kín đáo.`
    :garden
    ?`${venue.name} phù hợp với người lớn, khách lưu trú hoặc học viên ưa thích môi trường ít đông đúc để học kèm kỹ thuật cơ bản và thư giãn.`
    :is50m
    ?`${venue.name} có mặt hồ kích thước lớn phù hợp cho học sinh, sinh viên và người lớn tập bơi sải đường dài, rèn sức bền hoặc học bơi bài bản.`
    :isPublicCenter
    ?`${venue.name} phục vụ tốt học sinh, gia đình địa phương tại ${areaName} với nhu cầu học bơi ếch cơ bản, rèn đứng nước và phổ cập kỹ năng an toàn.`
    :`${venue.name} phù hợp cho cư dân quanh ${areaName} tìm địa điểm thuận đường để tập bơi cơ bản, duy trì vận động và trao đổi lớp kèm theo giờ.`;
  const autoEnvNote=[
    venue.environment?`Ghi nhận môi trường bơi: ${cleanCopy(venue.environment)}.`:'',
    isFourSeason?'Bể có yếu tố nước ấm hoặc che chắn giúp duy trì lịch tập ổn định hơn khi thời tiết chuyển lạnh.':'Với hồ ngoài trời hoặc bán ngoài trời, nên ưu tiên ca sáng sớm hoặc sau 16:00 và kiểm tra lịch hoạt động theo mùa.',
    isSaltOrOzone?'Công nghệ lọc muối/ozone/UV thường dịu hơn cho mắt và da nhạy cảm, tuy nhiên vẫn nên tráng nước sạch ngay sau buổi bơi.':''
  ].filter(Boolean).join(' ');
  const autoCheckInTip=`Đối chiếu địa chỉ (${venue.address||venue.provinceName}) và khu vực ${localityContext} trước khi xuất phát; hỏi rõ cổng gửi xe, quy định mũ/đồ bơi và lịch vệ sinh thay nước.${fallbackPoolText}`;
  const suitabilityParagraph=custom?.suitability||autoSuitability;
  const envParagraph=custom?.environmentNote||autoEnvNote;
  const checkInParagraph=custom?.checkInTip||autoCheckInTip;
  const heroDescText=custom?.heroDescription||`Xem thông tin ${venue.name} tại ${localityContext}: phân loại hồ (${cleanCopy(venue.access||venue.type||'dịch vụ địa phương')}), điều kiện sử dụng và cách liên hệ giáo viên, ban quản lý trước khi đặt lịch.`;
  const tuitionNoteText=custom?.tuitionNote||(residential
    ?`Tại ${venue.name}, chi phí sử dụng hồ phụ thuộc quy định thẻ cư dân hoặc phí khách đi cùng của BQL; luôn tách riêng phần học phí giáo viên khi trao đổi.`
    :garden
    ?`Chính sách vé bơi ngày tại ${venue.name} có thể thay đổi theo công suất phòng hoặc ngày cuối tuần; hãy xác nhận trực tiếp tại lễ tân trước khi hẹn HLV.`
    :`Chưa có bảng giá niêm yết cố định cho ${venue.name}. Hãy hỏi rõ quầy vé về giá vé lượt/vé tháng và hỏi riêng giáo viên về học phí, số buổi, phụ thu dụng cụ.`);
  const dynamicFaqs=[
    ...(custom?.extraFaqs||[]),
    {question:venue.name+' nằm ở khu vực nào?',answer:venue.address?`Địa chỉ theo dữ liệu: ${venue.address}, thuộc phạm vi tham chiếu ${localityContext}. Do tên đường và phường/xã có thể thay đổi sau sáp nhập, hãy xác nhận cổng vào thực tế với ban quản lý trước khi đến.`:`Chưa có số nhà chi tiết cho ${venue.name} tại ${localityContext}. Hãy mở bản đồ theo tên địa điểm và hỏi trực tiếp người phụ trách.`},
    {question:`${venue.name} phù hợp với đối tượng và thời tiết nào?`,answer:`${suitabilityParagraph} ${envParagraph}`},
    {question:'Có thể liên hệ ai để đăng ký học bơi tại '+venue.name+'?',answer:venue.instructors.length?`Hồ sơ hiện ghi nhận ${venue.instructors.length} đầu mối dạy bơi trong mục “Giáo viên & liên hệ địa điểm”. Hãy hỏi trực tiếp giáo viên về lứa tuổi nhận dạy, số người mỗi nhóm và chi phí vào hồ.`:`Dữ liệu chưa có số giáo viên riêng gắn trực tiếp với ${venue.name}. Bạn có thể hỏi quầy vé/ban quản lý tại hồ${related[0]?` hoặc tham khảo thêm ${related[0].name}`:''}.`},
    {question:'Vé vào hồ và học phí tại '+venue.name+' cần hỏi những gì?',answer:tuitionNoteText},
    {question:residential?'Khách ngoài có được học tại '+venue.name+' không?':'Cần lưu ý gì khi đi học buổi đầu tại '+venue.name+'?',answer:`${accessNote} ${checkInParagraph}`},
  ];
  return {
    ...metadata(venue.name,venue.provinceName),id:venue.id,slug:venue.slug,name:venue.name,shortName:venue.shortName||venue.name,areaName,areaHref,site,province:{name:venue.provinceName,href:venue.provinceHref},
    canonical:'https://dayboi.vip'+venue.detailHref,updatedAt:'2026-11-20',noIndex:!venue.indexable,variant:residential?'residential':'public',address:venue.address||'Chưa có địa chỉ chi tiết trong dữ liệu',oldAddress:venue.oldAddress||'',category:venue.access||venue.type||venue.entityType||'Địa điểm bơi trong danh bạ',
    hotline:'',phoneHref:'',zaloHref:'',contacts:{operators:venue.operators,instructors:venue.instructors},hero,
    heroDescription:heroDescText,
    badges:[{icon:'pin',label:venue.provinceName},{icon:'people',label:venue.instructors.length?`${venue.instructors.length} đầu mối dạy bơi trong hồ sơ`:'Xác nhận giáo viên trước khi học'},{icon:'shield',label:residential?'Kiểm tra quyền dùng hồ':'Hỏi điều kiện tổ chức lớp'}],
    quickFacts:[{icon:'pin',label:'Địa chỉ',value:venue.address||'Cần bổ sung địa chỉ'},{icon:'swim',label:'Loại địa điểm',value:cleanCopy(venue.access||venue.type||venue.entityType||'Cần xác nhận')},{icon:'people',label:'Giáo viên / đơn vị dạy',value:venue.instructors.length?`${venue.instructors.length} liên hệ theo hồ sơ`:'Chưa có liên hệ riêng',note:'Xem từng chủ thể bên dưới'},{icon:'ticket',label:'Vé & học phí',value:'Xác nhận riêng từng khoản'},{icon:'shield',label:'Điều kiện sử dụng',value:residential?'Theo quy định cư dân / BQL':'Theo nội quy địa điểm'}],
    photos:[],galleryIllustrations:[hero],galleryTitle:'Không gian bơi minh họa',galleryNote:'Hồ sơ hiện chưa có ảnh thực tế riêng cho '+venue.name+'. Hình đang dùng là minh họa chung, không phải tư liệu khảo sát địa điểm.',
    facilities:[{label:'Thông tin địa điểm',status:'documented',note:cleanCopy(venue.access||venue.type||venue.entityType||'Có tên và địa chỉ trong danh bạ')},{label:'Môi trường bơi',status:venue.environment?'documented':'updating',note:cleanCopy(venue.environment||'Chưa có thông tin riêng về trong nhà, ngoài trời hoặc nhiệt độ nước')},{label:'Hình thức học',status:venue.instructors.length?'documented':'updating',note:venue.instructors.length?'Có đầu mối dạy bơi trong dữ liệu; lịch, lớp và khu tập cần hỏi trực tiếp.':'Chưa có đầu mối giáo viên riêng được công bố trong hồ sơ.'},{label:'Vé và giờ sử dụng',status:'updating',note:'Hỏi quầy vé hoặc ban quản lý trước khi sắp xếp buổi học'},{label:'Độ sâu, cứu hộ và khu cho trẻ',status:'unverified',note:'Cần kiểm tra thực tế và thống nhất khu tập phù hợp trình độ'}],
    facilityNote:'“Theo tài liệu” phản ánh thông tin đã lưu, không xác nhận tình trạng vận hành hiện tại. '+cleanCopy(venue.missing||''),
    courses,courseIntro:'Các nhu cầu học có thể trao đổi với giáo viên. Nội dung dưới đây không xác nhận lớp đang mở tại địa điểm; cần thống nhất điều kiện tổ chức trước khi đăng ký.',styles:swimmingTechniques('vi'),
    location:{mapsSearchUrl:map,note:'Liên kết Maps là truy vấn theo tên và địa chỉ. Hãy đối chiếu cổng vào và điểm hẹn với người phụ trách trước khi di chuyển.',directions:[{label:'Tên và địa chỉ trong hồ sơ',text:venue.address||'Cần bổ sung địa chỉ cụ thể'},{label:'Trước khi di chuyển',text:checkInParagraph},...(alternateAddresses.length?[{label:'Biến thể địa chỉ cần đối chiếu',text:alternateAddresses.join(' · ')}]:[])]},
    preparation:sharedPreparation,preparationImage:'/images/pool-detail/swimming-gear.webp',tuition:sharedTuition,tuitionNote:tuitionNoteText,
    guideTitle:'Chuẩn bị học bơi tại '+venue.name,guideIntro:`Tổng hợp ngữ cảnh địa bàn ${localityContext}, đặc điểm hồ bơi và các điểm cần xác nhận trước buổi học đầu tại ${venue.name}.`,
    guide:[
      {id:'thong-tin-dia-diem',title:'Địa chỉ và ngữ cảnh khu vực',paragraphs:[`${venue.name} được ghi nhận tại ${venue.address||venue.provinceName} (phạm vi tra cứu: ${localityContext}).`,...(venue.services||venue.pros?[`Tài liệu hiện có mô tả: ${cleanCopy(venue.services||venue.pros)}. Hãy xác nhận tình trạng thực tế trước khi chọn nơi học.`]:[]),...(venue.detail?[`Ghi chú trong hồ sơ: ${cleanCopy(venue.detail)}`]:[]),accessNote]},
      {id:'doi-tuong-va-moi-truong',title:'Đối tượng phù hợp và điều kiện mặt nước',paragraphs:[suitabilityParagraph,envParagraph]},
      {id:'chon-giao-vien',title:'Liên hệ đúng người phụ trách',paragraphs:[venue.instructors.length?'Danh sách bên dưới giữ tên đơn vị, người liên hệ và số điện thoại theo từng hồ sơ. Nhiều đơn vị cùng được nhắc tới không có nghĩa họ cùng vận hành hồ.':'Dữ liệu chưa có giáo viên riêng gắn với hồ này. Hãy hỏi ban quản lý về người được phép hướng dẫn hoặc tham khảo các địa điểm khác trong khu vực.','Hỏi giáo viên về nền tảng của người học, số người một nhóm, lịch dự kiến và cách điều chỉnh bài tập. Quyền dùng hồ, vé và giờ mở cửa cần trao đổi với ban quản lý hoặc quầy vé.']},
      {id:'luu-y-di-chuyen',title:residential?'Quyền dùng hồ nội khu & lối vào':'Kinh nghiệm đi lại và kiểm tra trước buổi đầu',paragraphs:[checkInParagraph,cleanCopy(venue.missing||'Hỏi lại trước giờ mở cửa theo mùa, độ sâu từng khu vực và chính sách bảo lưu hoặc đổi lịch nếu thời tiết xấu.')]}
    ],
    testimonials:[],faqs:dynamicFaqs,
    nearby:related.map(v=>({name:v.name,href:v.detailHref,description:v.address||v.provinceName})),accessNote,sources,
  };
}
