import { Link } from 'react-router-dom'
import MobileLayout from '../components/layout/MobileLayout'

const HomePage = () => (
  <MobileLayout
    labelledBy="welcome-heading"
    frameClassName="h-[812px] w-[375px] bg-[#f7f8f9]"
  >
    <div className="relative h-full w-full">
      <h1
        id="welcome-heading"
        className="absolute left-6 right-[124px] top-[549px] whitespace-nowrap text-[28px] font-medium leading-[33px] text-[#1d2226]"
      >
        Welcome to PopX
      </h1>
      <p className="absolute left-6 right-[123px] top-[592px] text-[18px] font-normal leading-6 text-[rgba(29,34,38,0.6)]">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>
      <Link
        to="/create-account"
        className="absolute left-5 right-5 top-[669px] flex items-center justify-center rounded-[6px] bg-[#6c25ff] text-base font-medium tracking-[0.01em] text-white transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgba(108,37,255,0.35)] h-[56px]"
      >
        <span className="flex h-[19px] items-center justify-center whitespace-nowrap px-4 text-center text-[16px] font-medium leading-[19px] text-white opacity-100">
          Create Account
        </span>
      </Link>
      <Link
        to="/login"
        className="absolute left-5 right-5 top-[735px] flex items-center justify-center rounded-[6px] bg-[#6C25FF4B] text-base font-medium tracking-[0.01em] text-[#1D2226] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgba(108,37,255,0.35)] h-[56px]"
        style={{fontWeight: 500, fontFamily: 'Rubik, sans-serif'}}
      >
        <span className="flex h-[19px] items-center justify-center whitespace-nowrap px-4 text-center text-[16px] font-medium leading-[19px] text-[#1D2226] opacity-100">
          Already Registered? Login
        </span>
      </Link>
    </div>
  </MobileLayout>
)

export default HomePage
