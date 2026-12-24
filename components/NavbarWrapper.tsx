'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import Navbar from './Navbar'
import { supabase } from '../lib/supabase'

export default function NavbarWrapper() {
  const pathname = usePathname()
  const [siteLogo, setSiteLogo] = useState('/Logo_white.png')
  const [siteName, setSiteName] = useState('dakulcosmetics')
  const [headerStyle, setHeaderStyle] = useState<'minimal' | 'classic' | 'modern' | 'fashion'>('minimal')
  const [logoSize, setLogoSize] = useState(32) // Smaller default size for navbar

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const { data, error } = await supabase.from('site_settings').select('site_logo,site_name,header_style,footer_logo_size').single()
        if (data && !error) {
          let logo = data.site_logo || ''
          // site_logo may be stored as JSON alongside momo settings
          if (logo.startsWith('{')) {
            try { logo = JSON.parse(logo).logo || '' } catch {}
          }
          // Only set logo if valid URL exists, otherwise default will be used
          if (logo && logo.trim() !== '') {
            setSiteLogo(logo)
          } else {
            setSiteLogo('/Logo_white.png')
          }
          if (data.site_name) setSiteName(data.site_name)
          if (data.header_style) setHeaderStyle(data.header_style as any)
          // Use a smaller size for navbar (32px) or half of footer logo size, whichever is smaller
          if (data.footer_logo_size) {
            const navSize = Math.min(32, data.footer_logo_size / 2)
            setLogoSize(navSize)
          }
        } else {
          // If no settings found, use default logo
          setSiteLogo('/Logo_white.png')
        }
      } catch (err) {
        // On error, use default logo
        setSiteLogo('/Logo_white.png')
      }
    }
    fetchSettings()
  }, [])

  // Home page handles its own navbar
  if (pathname === '/') return null

  return (
    <Navbar
      siteLogo={siteLogo}
      siteName={siteName}
      headerStyle={headerStyle}
      logoSize={logoSize}
    />
  )
}
