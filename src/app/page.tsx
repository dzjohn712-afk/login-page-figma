"use client";

import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      {/* Header */}
      <header className="relative flex h-[73px] w-full items-center border-b border-[#666666]/25 px-10 shrink-0">
        <div className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C4C4C4]" />
        <div className="ml-auto">
          <button className="flex h-10 w-[98px] items-center justify-center rounded-lg border border-[#111111] text-base text-[#111111] transition-colors hover:bg-gray-50">
            Log in
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex w-full flex-1 mx-auto max-w-[1440px]">
        {/* Left Image Section */}
        <div className="relative hidden w-[660px] lg:block shrink-0 overflow-hidden">
          <Image
            src="/images/balloon-bg-7bf827.png"
            alt="Hot air balloon"
            fill
            className="object-cover object-right"
            priority
          />
        </div>

        {/* Right Form Section */}
        <div className="flex flex-1 items-center justify-center py-12 px-6">
          <div className="w-full max-w-[534px] rounded-3xl p-6 lg:p-0">
            <div className="mb-8 flex items-center justify-between">
              <h1 className="text-[32px] font-medium leading-[1.5] text-[#333333]">
                Create an account
              </h1>
              <Link
                href="/login"
                className="text-base text-[#111111] underline hover:text-gray-600"
              >
                log in instead
              </Link>
            </div>

            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col gap-1">
                <label className="text-base text-[#666666]">First name</label>
                <input
                  type="text"
                  className="h-14 w-full rounded-xl border border-[#666666]/35 bg-transparent px-4 text-[#333333] outline-none focus:border-[#111111]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-base text-[#666666]">Last name</label>
                <input
                  type="text"
                  className="h-14 w-full rounded-xl border border-[#666666]/35 bg-transparent px-4 text-[#333333] outline-none focus:border-[#111111]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-base text-[#666666]">Email</label>
                <input
                  type="email"
                  className="h-14 w-full rounded-xl border border-[#666666]/35 bg-transparent px-4 text-[#333333] outline-none focus:border-[#111111]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-base text-[#666666]">Password</label>
                <input
                  type="password"
                  className="h-14 w-full rounded-xl border border-[#666666]/35 bg-transparent px-4 text-[#333333] outline-none focus:border-[#111111]"
                />
              </div>

              <label className="mt-2 flex cursor-pointer items-start gap-2 py-2 pr-2">
                <div className="relative mt-1 flex h-6 w-6 shrink-0 items-center justify-center">
                  <input
                    type="checkbox"
                    className="peer absolute h-full w-full cursor-pointer opacity-0"
                  />
                  <div className="h-6 w-6 rounded border border-[#666666]/35 peer-checked:hidden" />
                  <Image
                    src="/images/checkbox.svg"
                    alt="Checked"
                    width={24}
                    height={24}
                    className="hidden h-6 w-6 peer-checked:block"
                  />
                </div>
                <span className="text-base leading-[1.5] text-[#333333]">
                  By creating an account, I agree to our Terms of use
                  <br />
                  and Privacy Policy
                </span>
              </label>

              <button
                type="submit"
                className="mt-4 flex h-16 w-full items-center justify-center rounded-[40px] bg-[#111111] text-[22px] font-medium text-white opacity-25 transition-opacity hover:opacity-50"
              >
                Create an account
              </button>
            </form>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-[#666666]/25 bg-white py-12 shrink-0">
        <div className="mx-auto flex max-w-[1218px] flex-col gap-10 px-6">
          <div className="flex flex-wrap justify-between gap-10 lg:flex-nowrap">
            {/* Columns */}
            <div className="flex flex-1 flex-wrap justify-between gap-8">
              <div className="flex flex-col gap-2">
                <h3 className="mb-2 text-base text-[#333333]">Product</h3>
                <Link href="#" className="text-sm text-[#666666] hover:text-[#333333]">Pricing</Link>
                <Link href="#" className="text-sm text-[#666666] hover:text-[#333333]">Solutions</Link>
                <Link href="#" className="text-sm text-[#666666] hover:text-[#333333]">Education</Link>
                <Link href="#" className="text-sm text-[#666666] hover:text-[#333333]">Team plans</Link>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="mb-2 text-base text-[#333333]">About us</h3>
                <Link href="#" className="text-sm text-[#666666] hover:text-[#333333]">About</Link>
                <Link href="#" className="text-sm text-[#666666] hover:text-[#333333]">Branding</Link>
                <Link href="#" className="text-sm text-[#666666] hover:text-[#333333]">Newsroom</Link>
                <Link href="#" className="text-sm text-[#666666] hover:text-[#333333]">Partnerships</Link>
                <Link href="#" className="text-sm text-[#666666] hover:text-[#333333]">Affiliates</Link>
                <Link href="#" className="text-sm text-[#666666] hover:text-[#333333]">Careers</Link>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="mb-2 text-base text-[#333333]">Help and support</h3>
                <Link href="#" className="text-sm text-[#666666] hover:text-[#333333]">Help center</Link>
                <Link href="#" className="text-sm text-[#666666] hover:text-[#333333]">Contact us</Link>
                <Link href="#" className="text-sm text-[#666666] hover:text-[#333333]">Privacy & Terms</Link>
                <Link href="#" className="text-sm text-[#666666] hover:text-[#333333]">Safety information</Link>
                <Link href="#" className="text-sm text-[#666666] hover:text-[#333333]">Sitemap</Link>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="mb-2 text-base text-[#333333]">Community</h3>
                <Link href="#" className="text-sm text-[#666666] hover:text-[#333333]">Agencies</Link>
                <Link href="#" className="text-sm text-[#666666] hover:text-[#333333]">Freelancers</Link>
                <Link href="#" className="text-sm text-[#666666] hover:text-[#333333]">Engineers</Link>
              </div>
            </div>

            {/* App Store Logo */}
            <div className="flex shrink-0 gap-4">
              <Image src="/images/app-store.svg" alt="App Store & Google Play" width={376} height={52} className="h-[52px] w-auto" />
            </div>
          </div>

          <div className="h-px w-full bg-[#666666]/25" />

          {/* Bottom Bar */}
          <div className="flex flex-col-reverse items-center justify-between gap-6 sm:flex-row">
            <div className="flex items-center gap-14">
              <span className="text-sm text-[#333333]">@copyright 2022</span>
              <div className="flex items-center gap-6">
                <Link href="#" className="text-sm text-[#333333] hover:underline">Help</Link>
                <Link href="#" className="text-sm text-[#333333] hover:underline">Privacy</Link>
                <Link href="#" className="text-sm text-[#333333] hover:underline">Terms</Link>
              </div>
            </div>

            <div className="flex items-center gap-10">
              <Image src="/images/social-icons.svg" alt="Social Media" width={96} height={24} className="h-6 w-auto" />
              <button className="flex items-center gap-1 text-base text-[#333333]">
                English (United States)
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7 10L12 15L17 10H7Z" fill="#333333"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
