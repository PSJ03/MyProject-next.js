'use client'

import React from 'react'
import { usePathname } from 'next/navigation'

export default function Home() {
  // 💡 아래 변수에 기존 바닐라 사이트(팀 프로젝트)의 배포 주소를 넣으세요!
  const vanillaUrl = 'https://psj-project.vercel.app/'

  // 1. 네비게이션 액티브 로직 (Next.js용)
  const getNavLinkClass = (href: string) => {
    // Step 4(href가 '#')인 경우에만 active(글자 굵게, 흰색) 적용
    const isActive = href === '#'
    return `block py-[0.5rem] px-[1.02rem] text-[1rem] transition-colors ${
      isActive
        ? 'text-white font-bold'
        : 'text-[rgba(255,255,255,0.55)] hover:text-[rgba(255,255,255,0.75)]'
    }`
  }

  return (
    <div className='flex flex-col min-h-screen bg-[#fff] text-[#212529] font-sans'>
      {/* 1. 상단 네비게이션 바 (.navbar .bg-dark 완벽 복제) */}
      <nav className='bg-[#212529] w-full pt-[0.5rem] pb-[0.5rem] shadow-sm sticky top-0 z-50'>
        <div className='mx-auto flex items-center justify-between px-[0.75rem] w-full max-w-[1320px]'>
          {/* .navbar-brand */}
          <a
            href={`${vanillaUrl}/index.html`}
            className='text-white font-bold whitespace-nowrap pt-[0.3125rem] pb-[0.3125rem] mr-[1rem] text-[1.25rem]'
          >
            💻 WEB DEV GUIDE
          </a>

          {/* .navbar-nav .ms-auto */}
          <div className='flex pt-[0.25rem] pb-[0.25rem]'>
            <ul className='flex flex-row ml-auto pl-0 mb-0 list-none'>
              <li>
                <a
                  href={`${vanillaUrl}/index.html`}
                  className='block py-[0.5rem] px-[1.02rem] text-[1rem] text-[rgba(255,255,255,0.55)] hover:text-[rgba(255,255,255,0.75)] transition-colors'
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href={`${vanillaUrl}/step1.html`}
                  className='block py-[0.5rem] px-[1.02rem] text-[1rem] text-[rgba(255,255,255,0.55)] hover:text-[rgba(255,255,255,0.75)] transition-colors'
                >
                  Step 1 (HTML)
                </a>
              </li>
              <li>
                <a
                  href={`${vanillaUrl}/step2.html`}
                  className='block py-[0.5rem] px-[1.02rem] text-[1rem] text-[rgba(255,255,255,0.55)] hover:text-[rgba(255,255,255,0.75)] transition-colors'
                >
                  Step 2 (CSS)
                </a>
              </li>
              <li>
                <a
                  href={`${vanillaUrl}/step3.html`}
                  className='block py-[0.5rem] px-[1.02rem] text-[1rem] text-[rgba(255,255,255,0.55)] hover:text-[rgba(255,255,255,0.75)] transition-colors'
                >
                  Step 3 (JS)
                </a>
              </li>
              {/* Step 4는 현재 페이지니까 text-white font-bold 강제 적용 */}
              <li>
                <a
                  href='#'
                  className='block py-[0.5rem] px-[1.02rem] text-[1rem] transition-colors text-white font-bold'
                >
                  Step 4 (Next.js)
                </a>
              </li>
              <li>
                <a
                  href={`${vanillaUrl}/about.html`}
                  className='block py-[0.5rem] px-[1.02rem] text-[1rem] text-[rgba(255,255,255,0.55)] hover:text-[rgba(255,255,255,0.75)] transition-colors'
                >
                  About
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* 2. 메인 콘텐츠 (.container .my-5 .flex-grow-1) */}
      <main className='flex-grow flex flex-col mx-auto w-full px-[0.75rem] max-w-[1320px] mt-[3rem] mb-[3rem]'>
        {/* 제목 섹션 */}
        <div className='text-center w-full mb-[3rem]'>
          <h2 className='font-bold text-[#212529] mb-[0.5rem] text-[2.5rem]'>
            Step 4: Next.js 프레임워크 도입
          </h2>
          <p className='text-[#6c757d] font-light mx-auto text-[1.25rem] mb-[1rem] max-w-3xl'>
            바닐라 자바스크립트의 한계를 넘어, 컴포넌트 기반 UI와 서버 사이드
            렌더링(SSR)을 통해 현대적이고 강력한 웹 애플리케이션을 구축하는
            마지막 단계입니다.
          </p>
        </div>
        {/* 카드 그리드 (.row .g-4) */}
        <div className='flex flex-wrap -mx-[0.75rem] w-full mb-[3rem]'>
          {/* 카드 1 (.col-md-4) */}
          <div className='w-full md:w-1/3 px-[0.75rem] mb-[1.5rem] md:mb-0'>
            <div className='bg-white rounded-[0.375rem] h-full flex flex-col p-[1.5rem] border border-[rgba(0,0,0,.175)] shadow-[0_0.125rem_0.25rem_rgba(0,0,0,.075)]'>
              <h5 className='font-bold mb-[1rem] text-[1.25rem] text-[#212529] border-b border-[#dee2e6] pb-[0.5rem]'>
                컴포넌트 기반 UI
              </h5>
              <p className='text-[#6c757d] text-[0.875rem] mb-0'>
                페이지 전체를 매번 새로 짜는 대신, UI를 레고 블록처럼 독립적이고
                재사용 가능한 컴포넌트(Component)로 분할하여 개발 효율을
                극대화합니다.
              </p>
            </div>
          </div>

          {/* 카드 2 (.col-md-4 .bg-dark .text-white) */}
          <div className='w-full md:w-1/3 px-[0.75rem] mb-[1.5rem] md:mb-0'>
            <div className='bg-[#212529] text-white rounded-[0.375rem] h-full flex flex-col p-[1.5rem] border border-[rgba(0,0,0,.175)] shadow-[0_0.125rem_0.25rem_rgba(0,0,0,.075)]'>
              <h5 className='font-bold mb-[1rem] text-[#0d6efd] text-[1.25rem] border-b border-[#495057] pb-[0.5rem]'>
                SSR & CSR 동시 지원
              </h5>
              <p className='text-[rgba(255,255,255,.75)] text-[0.875rem] mb-0'>
                사용자와의 즉각적인 상호작용(CSR)은 물론, 초기 로딩 속도와
                검색엔진 최적화(SEO)에 유리한 서버 사이드 렌더링(SSR)을 기본
                제공합니다.
              </p>
            </div>
          </div>

          {/* 카드 3 (.col-md-4 배경색 지정) */}
          <div className='w-full md:w-1/3 px-[0.75rem]'>
            <div className='bg-[#f0f9ff] rounded-[0.375rem] h-full flex flex-col p-[1.5rem] border border-[rgba(0,0,0,.175)] shadow-[0_0.125rem_0.25rem_rgba(0,0,0,.075)]'>
              <h5 className='font-bold mb-[1rem] text-[#0dcaf0] text-[1.25rem] border-b border-[#b6effb] pb-[0.5rem]'>
                풀스택 라우팅
              </h5>
              <p className='text-[#6c757d] text-[0.875rem] mb-0'>
                복잡한 설정 없이 폴더 구조만으로 작동하는 강력한 라우팅(App
                Router) 기능을 제공하여, 프론트엔드와 백엔드를 아우르는 개발이
                가능합니다.
              </p>
            </div>
          </div>
        </div>

        {/* 코드 에디터 섹션 추가 */}
        {/* max-w-[1320px]를 제거하여 화면 너비를 최대한 활용하게 합니다 */}
        <div
          className='w-full mx-auto mt-10 mb-20 shadow-lg rounded-lg overflow-hidden flex'
          style={{ height: '500px' }}
        >
          <iframe
            src='https://codesandbox.io/embed/react-new?fontsize=14&hidenavigation=1&theme=dark'
            style={{
              width: '100%',
              height: '100%',
              border: 0,
              flex: 1, // 공간을 최대한 꽉 채우도록 설정
            }}
            title='react-next-editor'
            allow='accelerometer; ambient-light-sensor; camera; encrypted-media; geolocation; gyroscope; hid; microphone; midi; payment; usb; vr; xr-spatial-tracking'
            sandbox='allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts'
          ></iframe>
        </div>
      </main>

      {/* 3. 푸터 (.py-4 .bg-dark 완벽 복제) */}
      <footer className='w-full text-center text-white mt-auto bg-[#212529] pt-[1.87rem] pb-[1.87rem]'>
        <small className='text-[1em]'>
          © 2026 Web Programming Portfolio. No personal info included.
        </small>
      </footer>
    </div>
  )
}
