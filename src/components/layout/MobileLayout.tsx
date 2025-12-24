import type { ReactNode } from 'react'
import { classNames } from '../../lib/classNames'

type MobileLayoutProps = {
  children: ReactNode
  frameClassName?: string
  containerClassName?: string
  labelledBy?: string
}

const MobileLayout = ({ children, frameClassName, containerClassName, labelledBy }: MobileLayoutProps) => (
  <div
    className={classNames(
      'flex min-h-screen w-full items-center justify-center bg-white px-4 py-12',
      containerClassName,
    )}
  >
    <div
      className={classNames(
        'relative flex w-full max-w-[375px] flex-col',
        frameClassName,
      )}
      role="main"
      aria-labelledby={labelledBy}
    >
      {children}
    </div>
  </div>
)

export default MobileLayout
