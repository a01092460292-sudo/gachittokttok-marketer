'use client';
import { MouseEvent, useCallback, useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { track } from '@vercel/analytics';
import { supabase, SuccessStory } from '../lib/supabase';

const ebookUrl='https://app.notion.com/p/gachi-toktok-ebook/3bbadc431d3380e4a848d5f466747ff2?v=2ebdb0e27e4d4fb8bb354e27c62829af&source=copy_link';
const consultUrl='https://open.kakao.com/me/gachi_toktok';
const approvedBlogUrl: string | undefined = undefined;
function trackClick(name: string) {
  track(name);
}

const audiences=[
  ['병원·의원·한의원 원장님','/doctor-upper-body.png'],
  ['인테리어 대표님','https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=85'],
  ['필라테스·헬스장 대표님','https://static.wixstatic.com/media/f63b8b_93bbf3c2999744bab2ac3b29809efbb5~mv2.jpg/v1/fill/w_900,h_620,al_c,q_85/Bianca%20Profile.jpg'],
  ['온라인 스토어 운영하는 사업자','/online-store-workspace.png'],
  ['오프라인 카페, 음식점 사장님','https://images.squarespace-cdn.com/content/v1/5c885781b10f25869366c107/1562738522832-PZJ79Y73TB22DRPUQ269/biasol-sisterhood-hobart-hero.jpg'],
];
const strengths=[
 ['잠재고객에게 발견될 기회','대표님의 경험과 관점을 꾸준히 보여줄 수 있습니다.'],
 ['전문성을 쉽게 이해시키기','어려운 설명을 고객이 이해하는 콘텐츠로 바꿉니다.'],
 ['관심 있는 고객과 대화 시작하기','광고가 아닌 질문과 경험을 통해 관계를 시작합니다.'],
 ['콘텐츠 고민 줄이기','기획과 원고 작성의 부담을 덜고 본업에 집중할 수 있습니다.'],
];
const contentProblems=['현장 경험은 많은데 콘텐츠로 무엇을 말해야 할지 모르는 대표님','고객에게 설명할 때는 잘하지만 글로 쓰면 평범해지는 대표님','전문성은 있지만 SNS에서는 차이가 잘 드러나지 않는 대표님','매일 콘텐츠를 고민하느라 본업 시간이 줄어드는 대표님','조회수보다 실제 고객과 연결되는 콘텐츠가 필요한 대표님'];
const dynaMethod=[['01','경험을 듣습니다','대표님이 실제 고객에게 자주 하는 말과 현장에서 반복되는 상황을 찾습니다.'],['02','고객 반응을 봅니다','어떤 질문을 많이 하는지, 어디에서 망설이고 무엇을 궁금해하는지 봅니다.'],['03','기준을 찾습니다','대표님만 알고 있는 판단 기준과 다른 선택의 이유를 꺼냅니다.'],['04','콘텐츠로 구조화합니다','처음 보는 고객도 이해할 수 있는 스레드 콘텐츠로 만듭니다.']];
const dynaStory=[['01','12년 홈쇼핑','상품을 파는 일보다 고객 반응을 배운 시간','방송 시간, 구성, 가격, 고객 유입 타이밍에 따라 선택이 달라지는 현장을 경험했습니다.'],['02','직접 온라인 판매','판매자 입장에서 다시 고객을 만난 시간','스마트스토어와 쿠팡을 운영하며 검색, 광고, 클릭, 구매 전환까지 직접 확인했습니다.'],['03','스레드 운영','경험과 관점을 콘텐츠로 전한 시간','직접 콘텐츠를 발행하고 반응을 분석하며 사람들이 무엇에서 멈추고 계정을 기억하는지 배웠습니다.'],['04','지금의 다이나 마케터','사업자의 경험을 고객의 선택 이유로 만드는 일','그래서 지금은 대표님의 경험과 전문성을 찾아 고객이 이해하는 콘텐츠로 연결합니다.']];
const marketerServices=[
  ['01','스레드 마케팅','브랜드의 목소리를 찾고, 팔로우하고 싶은 콘텐츠와 꾸준히 소통하는 계정을 설계합니다.'],
  ['02','AI 콘텐츠 활용','AI를 생각을 정리하고 콘텐츠 실행 속도를 높이는 실무 파트너로 활용합니다.'],
  ['03','브랜드 메시지 설계','상품의 기능을 나열하는 대신, 고객이 관심을 가져야 할 이유를 선명한 언어로 정리합니다.'],
  ['04','온라인 쇼핑몰 운영','스마트스토어와 쿠팡 등 실제 판매 채널의 관점에서 콘텐츠와 상품을 연결합니다.'],
];
const faq=[
 ['스레드 계정이 없어도 가능한가요?','네. 신규 계정은 어떤 고객에게 무엇을 전할지 정리하고 프로필 방향부터 함께 설정합니다.'],
 ['게시물은 누가 올리나요?','기본 서비스는 콘텐츠 기획과 원고 제작이며, 계정 보안을 위해 게시물은 대표님이 직접 올립니다.'],
 ['대표님의 말투는 어떻게 반영하나요?','인터뷰와 기존 콘텐츠를 확인한 뒤 초안을 작성합니다. 대표님이 게시 전에 원고를 확인할 수 있습니다.'],
 ['비용과 구성은 어떻게 되나요?','월 30만원이며 스레드 원고 20건을 제작합니다. 업로드는 포함되지 않으며 포트폴리오 공개 조건으로 진행됩니다.'],
 ['조회수나 문의를 보장하나요?','특정 조회수, 팔로워 증가, 문의, 계약을 보장하지 않습니다. 콘텐츠의 반응을 확인하고 다음 방향을 꾸준히 개선합니다.'],
 ['병원·의원·한의원도 진행할 수 있나요?','업종과 고객에 맞는 콘텐츠 기획은 가능합니다. 의료 내용과 광고 표현의 최종 확인은 해당 의료기관에서 진행해야 합니다.'],
 ['계정 비밀번호를 전달해야 하나요?','기본 원고 제작 서비스에서는 계정 비밀번호를 받지 않습니다. 완성된 원고를 전달하면 대표님이 직접 게시합니다.'],
];

function StrengthIcon({index}:{index:number}){
  const common={width:30,height:30,viewBox:'0 0 32 32',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round' as const,strokeLinejoin:'round' as const,'aria-hidden':true};
  if(index===0)return <svg {...common}><circle cx="12" cy="10" r="3.5"/><path d="M5.5 24v-2.2c0-4 2.7-6.3 6.5-6.3s6.5 2.3 6.5 6.3V24"/><circle cx="22.5" cy="8" r="2.7"/><path d="M20.5 14.2c4.4-.8 7 1.7 7 5.4v1.8"/></svg>;
  if(index===1)return <svg {...common}><path d="M5 15.5C5 9.7 9.8 6 16 6s11 3.7 11 9.5S22.2 25 16 25c-1.5 0-3-.2-4.3-.7L6 27l1.6-5.2A8.8 8.8 0 0 1 5 15.5Z"/><circle cx="12" cy="15.5" r="1" fill="currentColor" stroke="none"/><circle cx="16" cy="15.5" r="1" fill="currentColor" stroke="none"/><circle cx="20" cy="15.5" r="1" fill="currentColor" stroke="none"/></svg>;
  if(index===2)return <svg {...common}><rect x="5" y="19" width="5" height="8"/><rect x="14" y="13" width="5" height="14"/><rect x="23" y="6" width="5" height="21"/></svg>;
  return <svg {...common}><circle cx="16" cy="16" r="10"/><circle cx="16" cy="16" r="5"/><circle cx="16" cy="16" r="1.5" fill="currentColor" stroke="none"/><path d="m17 15 8-8M22 7h3v3"/></svg>;
}

export default function Home(){
  const [cursor,setCursor]=useState({x:-50,y:-50});
  const [particles,setParticles]=useState<{id:number;x:number;y:number}[]>([]);
  const [menuOpen,setMenuOpen]=useState(false);
  const [ebookPreviewOpen,setEbookPreviewOpen]=useState(false);
  const [aboutOpen,setAboutOpen]=useState(false);
  const closeEbookPreview=useCallback(()=>setEbookPreviewOpen(false),[]);
  useEffect(()=>{const move=(e:globalThis.MouseEvent)=>setCursor({x:e.clientX,y:e.clientY});window.addEventListener('mousemove',move);return()=>window.removeEventListener('mousemove',move)},[]);
  const burst=(e:MouseEvent<HTMLElement>)=>{const next=Array.from({length:7},(_,i)=>({id:Date.now()+i,x:e.clientX,y:e.clientY}));setParticles(v=>[...v,...next]);setTimeout(()=>setParticles(v=>v.filter(p=>!next.some(n=>n.id===p.id))),700)};
  const openEbookPreview=()=>{setMenuOpen(false);setEbookPreviewOpen(true)};
  return <main onClick={burst}>
    <Analytics/>
    <div className="custom-cursor" style={{transform:`translate(${cursor.x}px,${cursor.y}px)`}}><span>DYNA</span></div>{particles.map((p,i)=><i key={p.id} className="particle" style={{left:p.x,top:p.y,'--angle':`${i*51}deg`} as React.CSSProperties}/>)}
    <header className="site-header">
      <a className="brand" href="/">다이나 마케터</a>
      <button className="menu-toggle" type="button" aria-label="메뉴 열기" aria-expanded={menuOpen} onClick={()=>setMenuOpen(v=>!v)}><span/><span/></button>
      <nav className={menuOpen?'open':''}>
        <span className="nav-home"><a href="/">홈</a><span className="home-submenu"><button type="button" onClick={()=>{setMenuOpen(false);setAboutOpen(true)}}>다이나 마케터 소개</button></span></span>
        <a href="#service" onClick={()=>{setMenuOpen(false);trackClick('service_detail')}}>스레드 마케팅</a>
        <span className="nav-home"><a href="#cases" onClick={()=>setMenuOpen(false)}>직접 운영 콘텐츠</a><span className="home-submenu"><a href="#cases" onClick={()=>setMenuOpen(false)}>콘텐츠 사례 보기</a></span></span>
        <span className="nav-ebook"><button type="button">무료 전자책 ⌄</button><span className="ebook-submenu"><a className="ebook-menu-link" href={ebookUrl} target="_blank" rel="noopener noreferrer" onClick={()=>trackClick('ebook_header')}>무료로 바로 읽기</a><button type="button" onClick={openEbookPreview}>목차 미리보기</button></span></span>
        <a href="#faq" onClick={()=>setMenuOpen(false)}>자주 묻는 질문</a>
        <span className="nav-store muted-store"><button type="button">온라인 스토어 ⌄</button><span className="store-submenu"><a href="https://mkt.shopping.naver.com/link/68b304345451ef48c677ac51" target="_blank" rel="noopener noreferrer">스마트스토어</a><a href="https://link.coupang.com/re/SHOPPAGESHAREVID?pageKey=A01356606&amp;lptag=A01356606&amp;sourceType2=brandstore_share&amp;title=%EB%8B%A4%EC%9D%B4%EB%82%98%20%EB%A6%AC%EB%B9%99&amp;destUrl=https%3A%2F%2Fshop.coupang.com%2Fvid%2FA01356606%3Fsource%3Dbrandstore_share" target="_blank" rel="noopener noreferrer">쿠팡 마이샵</a><a href="https://litt.ly/gachi_toktok" target="_blank" rel="noopener noreferrer">리빙 꿀템 추천</a></span></span>
      </nav>
      <a className="nav-cta" href={ebookUrl} target="_blank" rel="noopener noreferrer" onClick={()=>trackClick('ebook_header')}>무료 전자책 바로 읽기</a>
    </header>
    <section className="hero" id="home">
      <div className="hero-copy"><p className="eyebrow">홈쇼핑 영업 12년, 지금도 직접 판매하는 마케터</p>
        <h1 className="campaign-title"><span>대표님의 경험을</span><span>고객이 이해하고 기억하는</span><span>콘텐츠로 바꿉니다.</span></h1>
        <p>고객이 자주 묻는 질문, 현장에서 쌓인 판단 기준, 대표님만의 말투를 찾아 처음 보는 사람도 이해할 수 있는 스레드 콘텐츠로 구조화합니다.</p>
        <div className="actions"><a className="btn dark" href={ebookUrl} target="_blank" rel="noopener noreferrer" onClick={()=>trackClick('ebook_hero')}>무료 전자책 바로 읽기</a><a className="btn outline" href={consultUrl} target="_blank" rel="noopener noreferrer" onClick={()=>trackClick('consult_hero')}>스레드 콘텐츠 상담하기</a><a className="service-text" href="#service" onClick={()=>trackClick('service_detail')}>서비스 구성 자세히 보기</a></div>
      </div>
      <div className="hero-image"><img src="/dyna-phone-threads-hd.png" alt="스레드 콘텐츠 화면"/></div>
    </section>
    <section className="brand-philosophy"><p className="eyebrow">DYNA POINT OF VIEW</p><h2>사업 안에는 이미<br/>콘텐츠가 있습니다</h2><p>매일 고객에게 설명하는 말, 현장에서 반복해서 받는 질문,<br/>{' '}오랫동안 일하며 생긴 판단 기준.</p><p>대표님에게는 너무 익숙해서 지나치는 것들이<br/>{' '}고객에게는 그 사업을 선택하는 이유가 됩니다.</p><strong>다이나 마케터는 그 경험을 찾아 고객이 이해할 수 있는 콘텐츠로 바꿉니다.</strong></section>
    <section className="strengths" id="threads">{strengths.map(([title,text],i)=><article key={title}><div className="icon"><StrengthIcon index={i}/></div><div><h2>{title}</h2><p>{text}</p></div></article>)}</section>
    <section className="method"><div className="section-head"><p className="eyebrow">THE DYNA METHOD</p><h2>다이나는 이렇게<br/>콘텐츠를 찾습니다</h2><p>경험을 듣고, 고객의 반응을 관찰해, 대표님만의 기준을 콘텐츠로 구조화합니다.</p></div><div className="method-grid">{dynaMethod.map(([number,title,text])=><article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section className="audience" id="audience"><div className="section-head"><p className="eyebrow">FOR BUSINESS OWNERS</p><h2>이런 분들께 추천합니다</h2><p>업종보다 중요한 것은, 대표님 안에 이미 있는 경험을 아직 콘텐츠로 꺼내지 못했다는 점입니다.</p></div><div className="audience-grid">{audiences.map(([title,image])=><article key={title}><img src={image} alt=""/><p>{title}</p></article>)}</div><div className="problem-panel"><p className="eyebrow">ESPECIALLY FOR YOU</p><h3>이런 대표님과 특히 잘 맞습니다</h3><ul>{contentProblems.map(problem=><li key={problem}>{problem}</li>)}</ul></div></section>
    <div className="campaign-section service-entry"><a className="btn outline" href="#service" onClick={()=>trackClick('service_detail')}>스레드 콘텐츠 대행 구성 보기</a></div>
    <ServiceSection/>
    <ContentCases/>
    <section className="campaign-section ebook-section">
      <div><p className="eyebrow">FREE E-BOOK</p><h2>사장님의 경험을 고객이 읽는 글로 바꾸는<br/> 스레드 시작 가이드</h2>
        <p>프로필을 어떻게 써야 할지, 첫 글은 무엇으로 시작할지, 우리 업종에는 어떤 콘텐츠가 맞을지 막히는 대표님을 위해 만들었습니다.</p>
        <ul className="campaign-checks">{['10분 프로필 세팅법','글을 읽히게 만드는 10가지 기준','6개 업종별 콘텐츠 아이디어','직접 운영과 대행을 판단하는 기준'].map(item=><li key={item}>{item}</li>)}</ul>
        <div className="actions"><a className="btn dark" href={ebookUrl} target="_blank" rel="noopener noreferrer" onClick={()=>trackClick('ebook_section')}>무료 전자책 바로 읽기</a><button className="btn outline" type="button" onClick={openEbookPreview}>전자책 목차 미리보기</button></div>
      </div><img src="/dyna-free-ebook-cutout.png" alt="다이나 마케터 스레드 무료 전자책 표지"/>
    </section>
    <section className="campaign-section campaign-faq" id="faq"><h2>자주 묻는 질문</h2>
      {faq.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      <a className="btn dark" href={consultUrl} target="_blank" rel="noopener noreferrer" onClick={()=>trackClick('consult_faq')}>내 계정 상담하기</a>
    </section>
    <section className="field-proof"><div><p className="eyebrow">STILL IN THE FIELD</p><h2>마케팅만 이야기하지 않습니다.<br/>지금도 직접 팔고 있습니다.</h2><p>스마트스토어와 쿠팡을 직접 운영하며 상품, 광고, 고객 반응과 구매 전환을 계속 확인합니다. 그래서 다이나의 콘텐츠 마케팅은 이론보다 실제 판매 현장에서 출발합니다.</p></div><div className="field-links desktop-field-links"><a href="https://mkt.shopping.naver.com/link/68b304345451ef48c677ac51" target="_blank" rel="noopener noreferrer">스마트스토어</a><a href="https://link.coupang.com/re/SHOPPAGESHAREVID?pageKey=A01356606&amp;lptag=A01356606&amp;sourceType2=brandstore_share&amp;title=%EB%8B%A4%EC%9D%B4%EB%82%98%20%EB%A6%AC%EB%B9%99&amp;destUrl=https%3A%2F%2Fshop.coupang.com%2Fvid%2FA01356606%3Fsource%3Dbrandstore_share" target="_blank" rel="noopener noreferrer">쿠팡 마이샵</a><a href="https://litt.ly/gachi_toktok" target="_blank" rel="noopener noreferrer">리빙 꿀템 추천</a></div></section>
    <section className="work-note"><p className="eyebrow">HOW I WORK</p><h2>1인사업자의 시간을 이해합니다</h2><p>저 역시 온라인스토어와 콘텐츠 사업을 함께 운영하는 1인사업자입니다. 반복 업무는 AI와 자동화로 줄이고, 사람의 판단이 필요한 고객 이해와 콘텐츠 기획에 시간을 더 씁니다.</p></section>
    <section className="closing"><div><h2>대표님에게 익숙해서 지나쳤던 경험이<br/> 고객에게는 선택의 이유가 될 수 있습니다.</h2>
      <p>먼저 무료 전자책으로 프로필과 첫 글을 정리해보세요. 꾸준한 기획과 원고 작성이 어렵다면 현재 계정에서 가장 먼저 정리해야 할 부분부터 함께 찾겠습니다.</p></div>
      <div className="actions"><a className="btn light" href={ebookUrl} target="_blank" rel="noopener noreferrer" onClick={()=>trackClick('ebook_bottom')}>무료 전자책 바로 읽기</a><a className="btn glass" href={consultUrl} target="_blank" rel="noopener noreferrer" onClick={()=>trackClick('consult_bottom')}>내 계정 상담하기</a></div>
    </section>
    <footer><strong>다이나 마케터</strong><div className="mobile-store-links"><a href="https://mkt.shopping.naver.com/link/68b304345451ef48c677ac51" target="_blank" rel="noopener noreferrer">스마트스토어</a><a href="https://link.coupang.com/re/SHOPPAGESHAREVID?pageKey=A01356606&amp;lptag=A01356606&amp;sourceType2=brandstore_share&amp;title=%EB%8B%A4%EC%9D%B4%EB%82%98%20%EB%A6%AC%EB%B9%99&amp;destUrl=https%3A%2F%2Fshop.coupang.com%2Fvid%2FA01356606%3Fsource%3Dbrandstore_share" target="_blank" rel="noopener noreferrer">쿠팡 마이샵</a><a href="https://litt.ly/gachi_toktok" target="_blank" rel="noopener noreferrer">리빙 꿀템 추천</a></div><small>© DYNA MARKETER. ALL RIGHTS RESERVED.</small></footer>
    {!ebookPreviewOpen&&<aside className="mobile-cta" aria-label="빠른 연결"><a className="btn dark" href={ebookUrl} target="_blank" rel="noopener noreferrer" onClick={()=>trackClick('ebook_bottom')}>전자책 무료로 읽기</a><a className="btn consult-mobile" href={consultUrl} target="_blank" rel="noopener noreferrer" onClick={()=>trackClick('consult_bottom')}>1:1 상담</a></aside>}
    {ebookPreviewOpen&&<EbookPreviewModal close={closeEbookPreview}/>}
    {aboutOpen&&<MarketerAboutModal close={()=>setAboutOpen(false)}/>}
  </main>;
}
function MarketerAboutModal({close}:{close:()=>void}){return <div className="about-overlay" role="dialog" aria-modal="true" aria-labelledby="about-title" onClick={close}><div className="about-modal" onClick={e=>e.stopPropagation()}><button className="about-close" type="button" onClick={close} aria-label="다이나 마케터 소개 닫기">닫기 <span>×</span></button><section className="marketer-about"><div className="about-intro"><p className="eyebrow">THE DYNA STORY</p><div className="experience-mark"><strong>12</strong><span>YEARS<br/>EXPERIENCE</span></div><div><h2 id="about-title">고객의 선택이 만들어지는<br/>현장을 이해합니다</h2><p>홈쇼핑 현장에서 약 12년 동안 상품이 소개되고 고객의 선택을 받는 과정을 가까이에서 경험했습니다. 무엇을 말할지뿐 아니라 어떻게 보여주고, 어떤 순서로 설명하며, 고객의 반응을 다음 전략에 반영할지를 알고 있습니다.</p></div></div><div className="story-timeline">{dynaStory.map(([number,title,subtitle,text])=><article key={number}><span>{number}</span><div><p>{title}</p><h3>{subtitle}</h3><small>{text}</small></div></article>)}</div><div className="philosophy"><p className="eyebrow">VALUE SMART PHILOSOPHY</p><h2>잘 보이게 만드는 것을 넘어, 제대로 선택받게</h2><p>좋은 상품도 고객이 그 가치를 이해하지 못하면 선택받기 어렵습니다. 다이나 마케터는 눈에 띄는 포장에 머물지 않고 브랜드와 상품의 본질을 발견해 고객의 언어로 설명하고, 콘텐츠와 판매 채널까지 자연스럽게 연결합니다.</p><strong>좋은 가치를 알아보고, 똑똑하게 알리고, 오래 사랑받게 합니다.</strong></div><section className="home-shopping-lessons"><p className="eyebrow">WHAT 12 YEARS TAUGHT ME</p><h2>12년 홈쇼핑에서 배운 것은<br/>‘말 잘하는 법’이 아니었습니다</h2><div><article><strong>고객은 각자의 타이밍에 들어옵니다</strong><p>한 번 설명했다고 모든 고객이 이해한 것은 아닙니다.</p></article><article><strong>상품 특징보다 선택 이유가 중요합니다</strong><p>무엇을 파는지보다 왜 필요한지를 설명해야 합니다.</p></article><article><strong>반응은 감이 아니라 숫자로 확인합니다</strong><p>콘텐츠도 발행 후 반응을 보고 다음 콘텐츠를 바꿉니다.</p></article></div></section><div className="about-services"><p className="eyebrow">WHAT I DO</p><h2>그래서 지금,<br/>이런 방식으로 마케팅합니다</h2><div className="service-grid">{marketerServices.map(([number,title,text])=><article key={number}><small>{number}</small><h3>{title}</h3><p>{text}</p></article>)}</div></div></section></div></div>}

function EbookPreviewModal({close}:{close:()=>void}) {
  useEffect(()=>{
    const previous=document.activeElement;
    const overflow=document.body.style.overflow;
    document.body.style.overflow='hidden';
    document.getElementById('ebook-close')?.focus();
    const handleKey=(event:KeyboardEvent)=>{
      if(event.key==='Escape') close();
      if(event.key!=='Tab') return;
      const links=document.querySelectorAll<HTMLElement>('.preview-panel button,.preview-panel a');
      const first=links[0], last=links[links.length-1];
      if(event.shiftKey && document.activeElement===first){event.preventDefault();last?.focus();}
      if(!event.shiftKey && document.activeElement===last){event.preventDefault();first?.focus();}
    };
    document.addEventListener('keydown',handleKey);
    return ()=>{
      document.removeEventListener('keydown',handleKey);
      document.body.style.overflow=overflow;
      if(previous instanceof HTMLElement) previous.focus();
    };
  },[close]);
  return <div className="preview-backdrop" onClick={close}>
    <section className="preview-panel" role="dialog" aria-modal="true" aria-labelledby="preview-title" onClick={event=>event.stopPropagation()}>
      <header><h2 id="preview-title">무료 전자책 미리보기</h2><button id="ebook-close" type="button" onClick={close}>닫기 ×</button></header>
      <div className="preview-scroll"><img src="/ebook-homepage-preview.png" alt="스레드 무료 전자책 소개와 목차"/></div>
      <div className="preview-actions"><a className="btn dark" href={ebookUrl} target="_blank" rel="noopener noreferrer" onClick={()=>trackClick('ebook_modal')}>전체 전자책 무료로 읽기</a><a className="btn outline" href={consultUrl} target="_blank" rel="noopener noreferrer" onClick={()=>trackClick('consult_bottom')}>내 계정 상담하기</a></div>
    </section>
  </div>;
}
function ServiceSection() {
  const steps=[
    ['계정과 프로필 확인','현재 소개 문구와 기존 콘텐츠를 살펴봅니다.'],
    ['업종·고객·목표 확인','어떤 고객에게 무엇을 알리고 싶은지 정리합니다.'],
    ['대표님 인터뷰','고객 질문, 현장 이야기, 대표님의 말투를 듣습니다.'],
    ['월간 콘텐츠 방향 설계','발견·신뢰·전환 콘텐츠의 역할을 나누어 기획합니다.'],
    ['월 20건 원고 제작','대표님의 경험과 업종에 맞는 스레드 원고를 작성합니다.'],
    ['반응 확인과 방향 개선','공개된 콘텐츠의 반응을 확인하고 다음 콘텐츠 방향에 반영합니다.'],
  ];
  return <section id="service" className="campaign-section service-section">
    <p className="eyebrow">THREADS CONTENT SERVICE</p>
    <h2>대표님의 경험과 말투를 살리는<br/> 스레드 콘텐츠 기획·원고 제작</h2>
    <p>업종과 고객을 먼저 이해하고, 대표님이 현장에서 반복해서 설명하는 말과 판단 기준을 찾아 스레드 콘텐츠로 구조화합니다.</p>
    <ol className="service-steps">{steps.map(([title,description])=><li key={title}><h3>{title}</h3><p>{description}</p></li>)}</ol>
    <article className="price-plan" id="service-plan"><p className="eyebrow">PORTFOLIO PLAN</p><h3>스레드 콘텐츠 기획·원고 제작</h3><strong className="plan-price">월 300,000원</strong>
      <ul className="campaign-checks">{['월 스레드 원고 20건','업종·고객·운영 목표 진단','현재 프로필 및 콘텐츠 점검','대표님 인터뷰','월간 콘텐츠 방향 기획','게시 전 원고 확인','콘텐츠 반응 확인 및 방향 개선','업로드 비포함'].map(item=><li key={item}>{item}</li>)}</ul>
      <h4>포트폴리오 공개 조건 안내</h4><p>월 30만원 상품은 포트폴리오 공개에 동의하는 조건으로 진행됩니다. 운영 계정, 작성 원고 일부, 콘텐츠 기획 과정 등을 다이나 마케터의 포트폴리오와 서비스 소개에 활용할 수 있으며, 공개 범위는 진행 전에 대표님과 협의합니다.</p>
      <a className="btn dark" href={consultUrl} target="_blank" rel="noopener noreferrer" onClick={()=>trackClick('consult_service')}>월 30만원 대행 상담하기</a>
    </article>
    {approvedBlogUrl&&<a className="service-text" href={approvedBlogUrl} target="_blank" rel="noopener noreferrer">블로그에서 자세한 안내 보기</a>}
  </section>;
}
function ContentCases() {
  const [stories,setStories]=useState<SuccessStory[]>([]);
  const [status,setStatus]=useState('콘텐츠 사례를 불러오고 있습니다.');
  useEffect(()=>{
    let active=true;
    supabase.from('success_stories').select('*').eq('is_published',true).order('sort_order').order('created_at',{ascending:false}).then(({data,error})=>{
      if(!active) return;
      setStories(data??[]);
      setStatus(error?'콘텐츠 사례를 불러오지 못했습니다.':'등록된 콘텐츠 사례가 없습니다.');
    });
    return ()=>{active=false;};
  },[]);
  return <section className="campaign-section" id="cases">
    <h2>직접 운영하며 확인한 콘텐츠 사례</h2>
    <p>다이나 마케터가 직접 운영하는 계정의 콘텐츠 사례입니다. 고객 대행 성과가 아니며 특정 조회수, 문의, 계약을 보장하지 않습니다.</p>
    {stories.length===0?<p role="status">{status}</p>:<div className="success-grid">{stories.map(story=>{
      const notes=story.description??'';
      const first=notes.match(/^첫 문장\s*[:：]\s*(.+)$/m)?.[1];
      const reaction=notes.match(/^반응\s*[:：]\s*(.+)$/m)?.[1];
      const improvement=notes.match(/^개선점\s*[:：]\s*(.+)$/m)?.[1];
      return <article key={story.id}><img src={story.image_url} alt={story.title+' 게시물 이미지'} loading="lazy"/>
        <div className="success-card-body"><h3>{story.title}</h3><dl>
          <dt>첫 문장</dt><dd>{first??'게시물 이미지에서 확인'}</dd>
          <dt>어떤 반응이 있었는지</dt><dd>{reaction??('좋아요 '+story.likes.toLocaleString()+' · 댓글 '+story.comments.toLocaleString())}</dd>
          <dt>다이나가 확인한 개선점</dt><dd>{improvement??'개선점 기록 준비 중'}</dd>
        </dl>{!first&&!reaction&&!improvement&&notes&&<p>{notes}</p>}
        {story.thread_url&&<a href={story.thread_url} target="_blank" rel="noopener noreferrer">Threads 원문 보기</a>}</div>
      </article>;
    })}</div>}
  </section>;
}
