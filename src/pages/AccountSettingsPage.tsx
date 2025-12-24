import { useLocation, useNavigate } from 'react-router-dom';
import MobileLayout from '../components/layout/MobileLayout';
import image from '../assets/image.png';
import camera from '../assets/camera.png';

const AccountSettingsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const user = location.state?.user;

  if (!user) {
    // If no user data, redirect to create account
    navigate('/create-account');
    return null;
  }

  return (
    <MobileLayout frameClassName="flex h-[812px] w-[375px] flex-col bg-[#f7f8f9] border border-[#e5e5e5]">
      {/* Account Settings Header */}
      <div
        className="bg-white w-full border-b border-[#f2f2f2] mb-0 shadow-[0px_3px_6px_#00000007]"
        style={{ height: '68px', opacity: 1 }}
      >
        <span
          className="block text-left"
          style={{
            width: '146px',
            height: '22px',
            position: 'absolute',
            left: '15px',
            top: '27px',
            fontFamily: 'Rubik, sans-serif',
            fontWeight: 400,
            fontSize: '18px',
            textTransform: 'capitalize',
            color: '#1D2226',
            opacity: 1,
            lineHeight: '22px',
            letterSpacing: 0
          }}
        >
          Account Settings
        </span>
      </div>
      {/* User Details Section */}
      <div className="flex-1 w-full px-5 pb-5">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
                <div className="relative mt-[30px]" style={{ width: '76px', height: '76px' }}>
              <img src={image} alt="profile" style={{ width: '76px', height: '76px', borderRadius: '50%', objectFit: 'cover' }} />
              <img src={camera} alt="camera" className="absolute bottom-0 right-0 w-6 h-6" />
            </div>
            <div className="flex flex-col">
                  <span
                    style={{
                      width: '73px',
                      height: '18px',
                      position: 'absolute',
                      left: '116px',
                      top: '98px',
                      fontFamily: 'Rubik, sans-serif',
                      fontWeight: 500,
                      fontSize: '15px',
                      textAlign: 'left',
                      textTransform: 'capitalize',
                      color: '#1D2226',
                      opacity: 1,
                      lineHeight: '18px',
                      letterSpacing: 0
                    }}
                  >
                    {user.fullName}
                  </span>
                  <span
                    style={{
                      width: '118px',
                      height: '17px',
                      position: 'absolute',
                      left: '116px',
                      top: '122px',
                      fontFamily: 'Rubik, sans-serif',
                      fontWeight: 400,
                      fontSize: '14px',
                      textAlign: 'left',
                      textTransform: 'capitalize',
                      color: '#1D2226',
                      opacity: 1,
                      lineHeight: '17px',
                      letterSpacing: 0
                    }}
                  >
                    {user.email}
                  </span>
            </div>
          </div>
              <div
                style={{
                  width: '337px',
                  height: '63px',
                  position: 'absolute',
                  left: '20px',
                  top: '204px',
                  fontFamily: 'Rubik, sans-serif',
                  fontWeight: 400,
                  fontSize: '14px',
                  textAlign: 'left',
                  textTransform: 'capitalize',
                  color: '#1D2226',
                  opacity: 1,
                  lineHeight: '18px',
                  letterSpacing: 0
                }}
              >
                Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
              </div>
        </div>
             <div
               style={{
                 position: 'absolute',
                 left: 0,
                 right: 0,
                 top: '277px',
                 width: '100%',
                 borderBottom: '2px dashed #CBCBCB',
                 height: 0,
               }}
             ></div>
      </div>
            {/* Bottom dashed border */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: '36px',
                width: '100%',
                borderBottom: '2px dashed #CBCBCB',
                height: 0,
              }}
            ></div>
         </MobileLayout>
       );
};

export default AccountSettingsPage;
