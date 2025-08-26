import { Search, MapPin, User, Heart, ShoppingCart, Menu } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full h-[70px] bg-white shadow-[0_0_6px_0_rgba(0,0,0,0.40)] sticky top-0 z-50">
      <div className="max-w-[1351px] mx-auto h-full flex items-center justify-between px-4 lg:px-8 xl:px-0">
        {/* Left section - Hamburger + Navigation */}
       
        <div className="flex items-center space-x-2 sm:space-x-4 lg:space-x-8">
          {/* Hamburger Menu */} 
          <button className="p-2 lg:p-0 hover:bg-gray-50 lg:hover:bg-transparent rounded">
            <Menu className="w-5 h-4 text-black/80 stroke-[0.8]" />
          </button>

          {/* Navigation Items - Hidden on mobile */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            <a
              href="#"
              className="font-source-sans font-bold text-[18px] xl:text-[20px] leading-[24.8px] text-text-primary uppercase hover:text-brand-red transition-colors"
            >
              MEN
            </a>
            <a
              href="#"
              className="font-source-sans font-bold text-[18px] xl:text-[20px] leading-[24.8px] text-text-primary uppercase hover:text-brand-red transition-colors"
            >
              WOMEN
            </a>
            <div className="relative">
              <a
                href="#"
                className="font-source-sans font-bold text-[18px] xl:text-[20px] leading-[24.8px] text-text-primary uppercase block pb-2 border-b-2 border-brand-red"
              >
                SNEAKERS
              </a>
            </div>
          </nav>
        </div>

        {/* Center section - Logo */}
        <div className="flex-shrink-0 absolute left-1/2 transform -translate-x-1/2 lg:relative lg:left-auto lg:transform-none">
          <a href="/" className="block">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/d4b38aa753b03d5b1d4f4e23e3b6c560530144fb?width=170"
              alt="Logo"
              className="w-[60px] h-[38px] sm:w-[70px] sm:h-[44px] lg:w-[85px] lg:h-[54px] object-contain"
            />
          </a>
        </div>

        {/* Right section - Search + Icons */}
        <div className="flex items-center space-x-1 sm:space-x-2 lg:space-x-4">
          {/* Search Bar - Hidden on mobile */}
          <div className="hidden lg:flex relative">
            <div className="relative">
              <input
                type="text"
                placeholder="What are you looking for?"
                className="w-[240px] xl:w-[279px] h-[40px] px-4 pr-16 border border-border-input rounded-full font-source-sans text-sm text-text-secondary placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent"
              />
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
                {/* Microphone Icon */}
                <svg
                  width="15"
                  height="23"
                  viewBox="0 0 15 23"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-[14px] h-[22px]"
                >
                  <path
                    d="M14.9615 9.14286V10.7143C14.9615 12.5231 14.3579 14.0965 13.1506 15.4347C11.9434 16.7729 10.4518 17.5402 8.67575 17.7366V19.3571H11.8186C12.0314 19.3571 12.2156 19.4349 12.3711 19.5904C12.5266 19.7459 12.6043 19.9301 12.6043 20.1429C12.6043 20.3557 12.5266 20.5398 12.3711 20.6953C12.2156 20.8508 12.0314 20.9286 11.8186 20.9286H3.96146C3.74866 20.9286 3.56451 20.8508 3.40901 20.6953C3.2535 20.5398 3.17575 20.3557 3.17575 20.1429C3.17575 19.9301 3.2535 19.7459 3.40901 19.5904C3.56451 19.4349 3.74866 19.3571 3.96146 19.3571H7.10432V17.7366C5.32828 17.5402 3.83665 16.7729 2.62943 15.4347C1.42221 14.0965 0.818604 12.5231 0.818604 10.7143V9.14286C0.818604 8.93006 0.896356 8.74591 1.05186 8.5904C1.20737 8.4349 1.39152 8.35715 1.60432 8.35715C1.81712 8.35715 2.00127 8.4349 2.15677 8.5904C2.31228 8.74591 2.39003 8.93006 2.39003 9.14286V10.7143C2.39003 12.2284 2.92816 13.5236 4.00443 14.5999C5.08069 15.6762 6.3759 16.2143 7.89003 16.2143C9.40417 16.2143 10.6994 15.6762 11.7756 14.5999C12.8519 13.5236 13.39 12.2284 13.39 10.7143V9.14286C13.39 8.93006 13.4678 8.74591 13.6233 8.5904C13.7788 8.4349 13.9629 8.35715 14.1757 8.35715C14.3885 8.35715 14.5727 8.4349 14.7282 8.5904C14.8837 8.74591 14.9615 8.93006 14.9615 9.14286ZM11.8186 4.42857V10.7143C11.8186 11.7946 11.4339 12.7195 10.6646 13.4888C9.89524 14.2582 8.97039 14.6429 7.89003 14.6429C6.80967 14.6429 5.88482 14.2582 5.11548 13.4888C4.34613 12.7195 3.96146 11.7946 3.96146 10.7143V4.42857C3.96146 3.34822 4.34613 2.42337 5.11548 1.65402C5.88482 0.884676 6.80967 0.500002 7.89003 0.500002C8.97039 0.500002 9.89524 0.884676 10.6646 1.65402C11.4339 2.42337 11.8186 3.34822 11.8186 4.42857Z"
                    fill="#4F5B66"
                  />
                </svg>
                {/* Search Icon */}
                <button>
                  <svg
                    width="19"
                    height="18"
                    viewBox="0 0 19 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-[18px] h-[18px]"
                  >
                    <g clipPath="url(#clip0_401_302)">
                      <mask
                        id="mask0_401_302"
                        style={{ maskType: "luminance" }}
                        maskUnits="userSpaceOnUse"
                        x="0"
                        y="0"
                        width="19"
                        height="18"
                      >
                        <path
                          d="M0.969971 0H18.97V18H0.969971V0Z"
                          fill="white"
                        />
                      </mask>
                      <g mask="url(#mask0_401_302)">
                        <path
                          d="M14.3699 13.401L18.1739 17.205M1.76489 8.18001C1.76489 13.864 7.91889 17.417 12.8419 14.575C13.9647 13.9272 14.8971 12.9951 15.5452 11.8725C16.1934 10.7498 16.5343 9.4763 16.5339 8.18001C16.5339 2.49501 10.3799 -1.05699 5.45789 1.78501C4.33488 2.43267 3.4023 3.36473 2.75399 4.48737C2.10569 5.61001 1.76454 6.88362 1.76489 8.18001Z"
                          stroke="black"
                          strokeOpacity="0.9"
                          strokeWidth="1.125"
                        />
                      </g>
                    </g>
                    <defs>
                      <clipPath id="clip0_401_302">
                        <rect
                          width="18"
                          height="18"
                          fill="white"
                          transform="translate(0.969971)"
                        />
                      </clipPath>
                    </defs>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Search Icon */}
          <button className="lg:hidden p-2 hover:bg-gray-50 rounded transition-colors">
            <Search className="w-5 h-5 text-text-icon" />
          </button>

          {/* Icon Group */}
          <div className="flex items-center">
            {/* Location Icon - Hidden on small mobile */}
            <button className="hidden sm:block p-1.5 lg:p-3 hover:bg-gray-50 rounded transition-colors">
              <svg
                width="29"
                height="29"
                viewBox="0 0 29 29"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 lg:w-7 lg:h-7"
              >
                <path
                  d="M15.4812 8.74646C15.4923 8.73782 15.506 8.73312 15.52 8.73312C15.5341 8.73312 15.5478 8.73782 15.5589 8.74646L18.7816 10.1808C18.8593 10.2187 18.8593 10.3127 18.7816 10.3316L15.5589 11.7677C15.5478 11.7764 15.5341 11.7811 15.52 11.7811C15.506 11.7811 15.4923 11.7764 15.4812 11.7677L12.2594 10.3316C12.1817 10.2946 12.1817 10.1997 12.2594 10.1808L15.4812 8.74646ZM19.4807 11.1445C19.5385 11.1256 19.5972 11.1626 19.5972 11.2195V15.7139C19.5972 15.7519 19.5773 15.7708 19.5385 15.7898L16.1604 17.3C16.1026 17.319 16.0439 17.2819 16.0439 17.2241V12.7306C16.0439 12.6927 16.0638 12.6737 16.1026 12.6547L19.4807 11.1445ZM14.9953 12.7297V17.2241C14.9953 17.281 14.9375 17.3379 14.8787 17.3L11.5007 15.7889C11.4627 15.7708 11.4429 15.7519 11.4429 15.7139V11.2195C11.4429 11.1626 11.5016 11.1066 11.5603 11.1436L14.9375 12.6547C14.9763 12.6728 14.9953 12.6927 14.9953 12.7306"
                  fill="#333333"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M6.64313 11.1301C6.82783 8.89633 7.8455 6.81366 9.4942 5.29529C11.1429 3.77692 13.3022 2.93382 15.5435 2.93329H16.0096C18.2509 2.93382 20.4102 3.77692 22.0589 5.29529C23.7076 6.81366 24.7253 8.89633 24.91 11.1301C25.1149 13.6183 24.3461 16.0889 22.7657 18.0217L17.6011 24.337C17.38 24.6073 17.1016 24.825 16.786 24.9745C16.4705 25.1241 16.1257 25.2016 15.7765 25.2016C15.4274 25.2016 15.0826 25.1241 14.767 24.9745C14.4515 24.825 14.1731 24.6073 13.952 24.337L8.78738 18.0217C7.20695 16.0889 6.43823 13.6183 6.64313 11.1301ZM15.5435 4.54916C13.7081 4.54993 11.9401 5.24053 10.5901 6.48395C9.24008 7.72738 8.40675 9.43281 8.25538 11.2619C8.08468 13.3327 8.72419 15.3888 10.0393 16.9974L15.2039 23.3146C15.2734 23.3996 15.3609 23.4681 15.4601 23.5152C15.5592 23.5622 15.7677 23.5866 15.7774 23.5866C15.8872 23.5866 15.9956 23.5622 16.0948 23.5152C16.194 23.4681 16.2815 23.3996 16.351 23.3146L21.5156 16.9974C22.8301 15.3885 23.4689 13.3324 23.2977 11.2619C23.1463 9.43265 22.3129 7.7271 20.9627 6.48365C19.6125 5.2402 17.8442 4.54971 16.0087 4.54916H15.5435Z"
                  fill="#333333"
                />
              </svg>
            </button>

            {/* Profile Icon */}
            <button className="p-1.5 lg:p-3 hover:bg-gray-50 rounded transition-colors">
              <svg
                width="24"
                height="25"
                viewBox="0 0 24 25"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 lg:w-6 lg:h-6"
              >
                <g clipPath="url(#clip0_401_317)">
                  <path
                    d="M22.4965 12.5C22.499 14.5895 21.8772 16.6321 20.7109 18.3658C19.7491 19.801 18.4484 20.9771 16.9238 21.79C15.3993 22.6029 13.6979 23.0275 11.9702 23.0263C9.40392 23.0291 6.92528 22.0932 5.00137 20.3949C3.07745 18.6966 1.84114 16.3533 1.52542 13.8066C1.27099 11.762 1.62202 9.6877 2.53503 7.84069C3.44803 5.99368 4.88287 4.45512 6.66178 3.41565C8.4407 2.37618 10.4855 1.88147 12.5428 1.99282C14.6002 2.10418 16.5796 2.8167 18.2359 4.04211C19.5573 5.02093 20.6309 6.29572 21.3708 7.76427C22.1107 9.23282 22.4962 10.8543 22.4965 12.4987V12.5Z"
                    stroke="#3E3F45"
                    strokeWidth="1.97368"
                  />
                  <path
                    d="M13.47 7.87368C13.47 8.69341 12.799 9.3592 11.97 9.3592V11.1421C12.8464 11.1421 13.6858 10.7974 14.3056 10.1842C14.6116 9.88219 14.8546 9.52246 15.0207 9.12585C15.1867 8.72924 15.2723 8.30363 15.2727 7.87368H13.47ZM11.97 9.3592C11.1411 9.3592 10.47 8.69341 10.47 7.87236H8.66742C8.66742 8.74078 9.0161 9.57105 9.63452 10.1842C10.2543 10.7974 11.095 11.1421 11.97 11.1421V9.3592ZM10.47 7.87236C10.47 7.05394 11.1411 6.38815 11.97 6.38815V4.60526C11.0937 4.60526 10.2543 4.94999 9.63452 5.56315C9.3285 5.86516 9.08545 6.22489 8.91944 6.6215C8.75343 7.01812 8.66777 7.44373 8.66742 7.87368L10.47 7.87236ZM11.97 6.38815C12.799 6.38815 13.47 7.05394 13.47 7.87368H15.2727C15.2723 7.44373 15.1867 7.01943 15.0207 6.62282C14.8546 6.22621 14.6116 5.86648 14.3056 5.56447C13.684 4.94924 12.8446 4.60448 11.97 4.60526V6.38815ZM3.76347 18.4L2.90031 18.1447L2.75952 18.6118L3.08057 18.9803L3.76347 18.4ZM20.1766 18.4L20.8608 18.9803L21.1806 18.6118L21.0398 18.146L20.1766 18.4ZM8.36742 15.8947H15.5727V14.1118H8.36742V15.8947ZM8.36742 14.1118C7.13978 14.1118 5.94373 14.5039 4.95952 15.2303C3.97693 15.9538 3.25461 16.9757 2.90031 18.1434L4.62663 18.6513C4.8688 17.8528 5.36266 17.154 6.03452 16.6592C6.71113 16.1629 7.5283 15.8951 8.36742 15.8947V14.1118ZM15.5727 15.8947C17.3385 15.8947 18.8332 17.0566 19.3135 18.6513L21.0398 18.1434C20.6858 16.9759 19.964 15.954 18.9819 15.2303C17.9939 14.5034 16.7993 14.1115 15.5727 14.1118V15.8947Z"
                    fill="#3E3F45"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_401_317">
                    <rect
                      width="23.6842"
                      height="25"
                      fill="white"
                      transform="translate(0.12793)"
                    />
                  </clipPath>
                </defs>
              </svg>
            </button>

            {/* Wishlist Icon - Hidden on small mobile */}
            <button className="hidden sm:block p-1.5 lg:p-3 hover:bg-gray-50 rounded transition-colors">
              <svg
                width="24"
                height="23"
                viewBox="0 0 24 23"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 lg:w-6 lg:h-6"
              >
                <g clipPath="url(#clip0_401_323)">
                  <path
                    d="M12.085 19.2212L11.97 19.3362L11.8435 19.2212C6.38097 14.2647 2.76997 10.9872 2.76997 7.66375C2.76997 5.36375 4.49497 3.63875 6.79497 3.63875C8.56597 3.63875 10.291 4.78875 10.9005 6.35275H13.0395C13.649 4.78875 15.374 3.63875 17.145 3.63875C19.445 3.63875 21.17 5.36375 21.17 7.66375C21.17 10.9872 17.559 14.2647 12.085 19.2212ZM17.145 1.33875C15.144 1.33875 13.2235 2.27025 11.97 3.73075C10.7165 2.27025 8.79597 1.33875 6.79497 1.33875C3.25297 1.33875 0.469971 4.11025 0.469971 7.66375C0.469971 11.9992 4.37997 15.5527 10.3025 20.9232L11.97 22.4412L13.6375 20.9232C19.56 15.5527 23.47 11.9992 23.47 7.66375C23.47 4.11025 20.687 1.33875 17.145 1.33875Z"
                    fill="#3E3F45"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_401_323">
                    <rect
                      width="23"
                      height="21.85"
                      fill="white"
                      transform="translate(0.469971 0.964996)"
                    />
                  </clipPath>
                </defs>
              </svg>
            </button>

            {/* Cart Icon */}
            <button className="relative p-1.5 lg:p-3 hover:bg-gray-50 rounded transition-colors">
              <svg
                width="26"
                height="25"
                viewBox="0 0 26 25"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 lg:w-6 lg:h-6"
              >
                <path
                  d="M9.84489 20.8333C10.1212 20.8333 10.3861 20.7236 10.5815 20.5282C10.7768 20.3329 10.8866 20.0679 10.8866 19.7917C10.8866 19.5154 10.7768 19.2504 10.5815 19.0551C10.3861 18.8597 10.1212 18.75 9.84489 18.75C9.56862 18.75 9.30367 18.8597 9.10832 19.0551C8.91297 19.2504 8.80322 19.5154 8.80322 19.7917C8.80322 20.0679 8.91297 20.3329 9.10832 20.5282C9.30367 20.7236 9.56862 20.8333 9.84489 20.8333ZM21.3032 20.8333C21.5795 20.8333 21.8444 20.7236 22.0398 20.5282C22.2351 20.3329 22.3449 20.0679 22.3449 19.7917C22.3449 19.5154 22.2351 19.2504 22.0398 19.0551C21.8444 18.8597 21.5795 18.75 21.3032 18.75C21.027 18.75 20.762 18.8597 20.5667 19.0551C20.3713 19.2504 20.2616 19.5154 20.2616 19.7917C20.2616 20.0679 20.3713 20.3329 20.5667 20.5282C20.762 20.7236 21.027 20.8333 21.3032 20.8333Z"
                  stroke="black"
                  strokeOpacity="0.9"
                  strokeWidth="1.875"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M2.55322 2.08333H6.34156L8.87906 14.1708C8.96572 14.5867 9.20322 14.96 9.54906 15.2258C9.89489 15.4917 10.3291 15.6325 10.7741 15.6242H19.9782C20.4224 15.6325 20.8557 15.4908 21.2016 15.2258C21.5482 14.96 21.7849 14.5867 21.8716 14.1708L23.3874 6.59666H7.28822"
                  stroke="black"
                  strokeOpacity="0.9"
                  strokeWidth="1.5625"
                  strokeLinecap="square"
                  strokeLinejoin="round"
                />
              </svg>
              {/* Cart Badge */}
              <span className="absolute -top-1 -right-1 bg-brand-red text-white text-xs font-semibold w-5 h-5 rounded-full flex items-center justify-center">
                2
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
