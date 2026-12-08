import type { JSX, SVGProps } from 'react'
import type { SocialPlatform } from '@/types/content'
import { InstagramIcon, YouTubeIcon } from './index'

export const socialIcons: Record<SocialPlatform, (props: SVGProps<SVGSVGElement>) => JSX.Element> =
  {
    instagram: InstagramIcon,
    youtube: YouTubeIcon,
  }
