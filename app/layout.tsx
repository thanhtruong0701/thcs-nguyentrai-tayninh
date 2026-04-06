import type { Metadata } from 'next';
import { getSchoolInfo } from '@/lib/db';
import './globals.css';

export const metadata: Metadata = {
  title: {
    template: '%s | Trường THCS Nguyễn Trãi',
    default: 'Trường THCS Nguyễn Trãi - Tây Ninh',
  },
  description: 'Cổng thông tin chính thức của Trường Trung học cơ sở Nguyễn Trãi, Tây Ninh. Cập nhật tin tức, thông báo, lịch học và các hoạt động giáo dục.',
  keywords: ['THCS Nguyễn Trãi', 'Tây Ninh', 'giáo dục', 'trường học', 'trung học cơ sở', 'Nguyễn Trãi School'],
  authors: [{ name: 'Trường THCS Nguyễn Trãi' }],
  creator: 'Trường THCS Nguyễn Trãi',
  publisher: 'Phòng Giáo Dục và Đào Tạo Tây Ninh',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'Trường THCS Nguyễn Trãi - Tây Ninh',
    description: 'Nơi khai phóng tài năng, nuôi dưỡng ước mơ. Cổng thông tin điện tử chính thức.',
    url: 'https://thcs-nguyentrai.tayninh.edu.vn',
    siteName: 'Trường THCS Nguyễn Trãi',
    locale: 'vi_VN',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
