import MobileLayout from '../components/layout/MobileLayout'
import FloatingLabelInput from '../components/form/FloatingLabelInput'

const SignInPage = () => (
  <MobileLayout labelledBy="signin-heading" frameClassName="flex h-[812px] w-[375px] flex-col gap-8 bg-[#f7f8f9] px-5 py-10">
    <header className="flex max-w-[232px] flex-col gap-3 text-left">
      <h1 id="signin-heading" className="text-[28px] font-medium leading-[34px] text-[#1d2226]">
        Signin to your PopX account
      </h1>
      <p className="text-lg leading-6 text-[rgba(29,34,38,0.6)]">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
    </header>
    <form className="flex w-full flex-col gap-5" onSubmit={(event) => event.preventDefault()}>
      <FloatingLabelInput
        type="email"
        name="email"
        autoComplete="email"
        label="Email Address"
        labelClassName="w-[85px]"
        placeholder="Enter email address"
        required
      />
      <FloatingLabelInput
        type="password"
        name="password"
        autoComplete="current-password"
        label="Password"
        labelClassName="w-[59px]"
        placeholder="Enter password"
        required
      />
      <button
        type="submit"
        className="mt-2 inline-flex h-12 w-full items-center justify-center rounded-md bg-[#cbcbcb] text-base font-semibold text-white transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgba(203,203,203,0.6)]"
      >
        Login
      </button>
    </form>
  </MobileLayout>
)

export default SignInPage
