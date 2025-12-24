
import { useNavigate } from 'react-router-dom';
import MobileLayout from '../components/layout/MobileLayout'
import FloatingLabelInput from '../components/form/FloatingLabelInput'
import RadioGroup from '../components/form/RadioGroup'


import { useState } from 'react';

const CreateAccountPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'yes',
  });


  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, isAgency: e.target.value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate('/account-settings', { state: { user: form } });
  };

  return (
    <MobileLayout labelledBy="create-account-heading" frameClassName="relative flex h-[812px] w-[375px] flex-col gap-6 bg-[#f7f8f9] px-5 py-10">
      <header className="text-left">
        <h1
          id="create-account-heading"
          className="h-[69px] w-[188px] font-['Rubik'] text-left text-[28px] font-medium leading-[34px] text-[#1d2226] opacity-100"
        >
          <span className="block">Create your</span>
          <span className="block">PopX account</span>
        </h1>
      </header>
      <form className="mt-6 flex flex-col gap-5" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-[29px]">
          <FloatingLabelInput
            type="text"
            name="fullName"
            autoComplete="name"
            label="Full Name"
            required
            withAsterisk
            value={form.fullName}
            onChange={handleChange}
          />
          <FloatingLabelInput
            type="tel"
            name="phone"
            autoComplete="tel"
            label="Phone number"
            required
            withAsterisk
            value={form.phone}
            onChange={handleChange}
          />
          <FloatingLabelInput
            type="email"
            name="email"
            autoComplete="email"
            label="Email address"
            required
            withAsterisk
            value={form.email}
            onChange={handleChange}
          />
          <FloatingLabelInput
            type="password"
            name="password"
            autoComplete="new-password"
            label="Password"
            required
            withAsterisk
            value={form.password}
            onChange={handleChange}
          />
          <FloatingLabelInput
            type="text"
            name="company"
            autoComplete="organization"
            label="Company name"
            value={form.company}
            onChange={handleChange}
          />
        </div>
        <RadioGroup
          name="isAgency"
          legend="Are you an Agency?"
          defaultValue={form.isAgency}
          options={[
            { label: 'Yes', value: 'yes' },
            { label: 'No', value: 'no' },
          ]}
          onChange={handleRadioChange}
        />
        <button
          type="submit"
          className="absolute left-[20px] top-[736px] inline-flex h-[46px] w-[335px] items-center justify-center rounded-[6px] bg-[#6c25ff] text-base font-medium text-white transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgba(108,37,255,0.35)] hover:-translate-y-0.5 hover:shadow-[0_10px_20px_rgba(108,37,255,0.18)]"
        >
          <span className="inline-block w-[120px] whitespace-nowrap text-center font-['Rubik'] text-[16px] font-medium leading-[19px] text-white opacity-100">
            Create Account
          </span>
        </button>
      </form>
    </MobileLayout>
  );
}

export default CreateAccountPage
