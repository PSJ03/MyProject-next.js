'use client'

import React, { useEffect } from 'react'

export default function Home() {
  const vanillaUrl = 'https://psj-project.vercel.app/'

  // 1. 페이지 로드 시 로컬 스토리지 확인 및 초기 다크모드 적용
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    const iconEl = document.getElementById('themeIcon')
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark')
      if (iconEl) iconEl.textContent = '☀️'
    }
  }, [])

  // 2. 다크모드 토글 함수 (useState 없이 직접 제어)
  const toggleDarkMode = () => {
    const htmlEl = document.documentElement
    const iconEl = document.getElementById('themeIcon')

    if (htmlEl.classList.contains('dark')) {
      htmlEl.classList.remove('dark')
      localStorage.setItem('theme', 'light')
      if (iconEl) iconEl.textContent = '🌙'
    } else {
      htmlEl.classList.add('dark')
      localStorage.setItem('theme', 'dark')
      if (iconEl) iconEl.textContent = '☀️'
    }
  }

  // 3. 네비게이션 액티브 로직
  const getNavLinkClass = (href: string) => {
    const isActive = href === '#'
    return `block py-[0.5rem] px-[1.02rem] text-[1rem] transition-colors ${
      isActive
        ? 'text-white font-bold'
        : 'text-[rgba(255,255,255,0.55)] hover:text-[rgba(255,255,255,0.75)]'
    }`
  }

  return (
    <div className='flex flex-col min-h-screen bg-[#fff] dark:bg-[#121212] text-[#212529] dark:text-[#e0e0e0] font-sans transition-colors duration-300'>
      {/* 1. 상단 네비게이션 바 */}
      <nav className='bg-[#212529] dark:bg-[#000] dark:border-b dark:border-[#333] w-full pt-[0.5rem] pb-[0.5rem] shadow-sm sticky top-0 z-50 transition-colors duration-300'>
        <div className='mx-auto flex items-center justify-between px-[0.75rem] w-full max-w-[1320px]'>
          <a
            href={`${vanillaUrl}/index.html`}
            className='text-white font-bold whitespace-nowrap pt-[0.3125rem] pb-[0.3125rem] mr-[1rem] text-[1.25rem]'
          >
            💻 WEB DEV GUIDE
          </a>

          <div className='flex pt-[0.25rem] pb-[0.25rem]'>
            <ul className='flex flex-row ml-auto pl-0 mb-0 list-none'>
              <li>
                <a
                  href={`${vanillaUrl}/index.html`}
                  className={getNavLinkClass('/index.html')}
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href={`${vanillaUrl}/step1.html`}
                  className={getNavLinkClass('/step1.html')}
                >
                  Step 1 (HTML)
                </a>
              </li>
              <li>
                <a
                  href={`${vanillaUrl}/step2.html`}
                  className={getNavLinkClass('/step2.html')}
                >
                  Step 2 (CSS)
                </a>
              </li>
              <li>
                <a
                  href={`${vanillaUrl}/step3.html`}
                  className={getNavLinkClass('/step3.html')}
                >
                  Step 3 (JS)
                </a>
              </li>
              <li>
                <a href='#' className={getNavLinkClass('#')}>
                  Step 4 (Next.js)
                </a>
              </li>
              <li>
                <a
                  href={`${vanillaUrl}/about.html`}
                  className={getNavLinkClass('/about.html')}
                >
                  About
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* 2. 메인 콘텐츠 */}
      <main className='flex-grow flex flex-col mx-auto w-full px-[0.75rem] max-w-[1320px] mt-[3rem] mb-[3rem]'>
        <div className='text-center w-full mb-[3rem]'>
          <h2 className='font-bold text-[#212529] dark:text-white mb-[0.5rem] text-[2.5rem]'>
            Step 4: Next.js 프레임워크 도입
          </h2>
          <p className='text-[#6c757d] dark:text-[#a0a0a0] font-light mx-auto text-[1.25rem] mb-[1rem] max-w-3xl'>
            바닐라 자바스크립트의 한계를 넘어, 컴포넌트 기반 UI와 서버 사이드
            렌더링(SSR)을 통해 현대적이고 강력한 웹 애플리케이션을 구축하는
            마지막 단계입니다.
          </p>
        </div>

        {/* 카드 그리드 */}
        <div className='flex flex-wrap -mx-[0.75rem] w-full mb-[3rem]'>
          <div className='w-full md:w-1/3 px-[0.75rem] mb-[1.5rem] md:mb-0'>
            <div className='bg-white dark:bg-[#1e1e1e] rounded-[0.375rem] h-full flex flex-col p-[1.5rem] border border-[rgba(0,0,0,.175)] dark:border-[#333] shadow-[0_0.125rem_0.25rem_rgba(0,0,0,.075)] transition-colors duration-300'>
              <h5 className='font-bold mb-[1rem] text-[1.25rem] text-[#212529] dark:text-white border-b border-[#dee2e6] dark:border-[#333] pb-[0.5rem]'>
                컴포넌트 기반 UI
              </h5>
              <p className='text-[#6c757d] dark:text-[#bcbcbc] text-[0.875rem] mb-0'>
                페이지 전체를 매번 새로 짜는 대신, UI를 레고 블록처럼 독립적이고
                재사용 가능한 컴포넌트(Component)로 분할하여 개발 효율을
                극대화합니다.
              </p>
            </div>
          </div>

          <div className='w-full md:w-1/3 px-[0.75rem] mb-[1.5rem] md:mb-0'>
            <div className='bg-[#212529] dark:bg-[#1e1e1e] text-white rounded-[0.375rem] h-full flex flex-col p-[1.5rem] border border-[rgba(0,0,0,.175)] dark:border-[#333] shadow-[0_0.125rem_0.25rem_rgba(0,0,0,.075)] transition-colors duration-300'>
              <h5 className='font-bold mb-[1rem] text-[#0d6efd] text-[1.25rem] border-b border-[#495057] dark:border-[#333] pb-[0.5rem]'>
                SSR & CSR 동시 지원
              </h5>
              <p className='text-[rgba(255,255,255,.75)] dark:text-[#bcbcbc] text-[0.875rem] mb-0'>
                사용자와의 즉각적인 상호작용(CSR)은 물론, 초기 로딩 속도와
                검색엔진 최적화(SEO)에 유리한 서버 사이드 렌더링(SSR)을 기본
                제공합니다.
              </p>
            </div>
          </div>

          <div className='w-full md:w-1/3 px-[0.75rem]'>
            <div className='bg-[#f0f9ff] dark:bg-[#1e1e1e] rounded-[0.375rem] h-full flex flex-col p-[1.5rem] border border-[rgba(0,0,0,.175)] dark:border-[#333] shadow-[0_0.125rem_0.25rem_rgba(0,0,0,.075)] transition-colors duration-300'>
              <h5 className='font-bold mb-[1rem] text-[#0dcaf0] text-[1.25rem] border-b border-[#b6effb] dark:border-[#333] pb-[0.5rem]'>
                풀스택 라우팅
              </h5>
              <p className='text-[#6c757d] dark:text-[#bcbcbc] text-[0.875rem] mb-0'>
                복잡한 설정 없이 폴더 구조만으로 작동하는 강력한 라우팅(App
                Router) 기능을 제공하여, 프론트엔드와 백엔드를 아우르는 개발이
                가능합니다.
              </p>
            </div>
          </div>
        </div>

        {/* 코드 에디터 섹션 */}
        <div
          className='w-full mx-auto mt-10 mb-20 shadow-lg rounded-lg overflow-hidden flex bg-white'
          style={{ height: '500px' }}
        >
          <iframe
            src='https://codesandbox.io/embed/react-new?fontsize=14&hidenavigation=1&theme=dark'
            style={{ width: '100%', height: '100%', border: 0, flex: 1 }}
            title='react-next-editor'
            allow='accelerometer; ambient-light-sensor; camera; encrypted-media; geolocation; gyroscope; hid; microphone; midi; payment; usb; vr; xr-spatial-tracking'
            sandbox='allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts'
          ></iframe>
        </div>
      </main>

      {/* 3. 푸터 */}
      <footer className='w-full text-center text-white mt-auto bg-[#212529] dark:bg-[#000] dark:border-t dark:border-[#333] pt-[1.87rem] pb-[1.87rem] transition-colors duration-300'>
        <small className='text-[1em]'>
          © 2026 Web Programming Portfolio. No personal info included.
        </small>
      </footer>

      {/* 4. 다크모드 플로팅 버튼 */}
      <div className='fixed bottom-4 right-4 z-[1050]'>
        <button
          onClick={toggleDarkMode}
          className='w-[50px] h-[50px] rounded-full bg-[#212529] dark:bg-[#2c2c2c] text-white flex justify-center items-center shadow-lg transition-transform hover:-translate-y-1'
          aria-label='Toggle Dark Mode'
        >
          <span id='themeIcon'>🌙</span>
        </button>
      </div>
    </div>
  )
}
