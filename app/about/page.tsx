import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export const metadata = {
  title: 'Về chúng tôi - Trường THCS Nguyễn Trãi',
  description: 'Tìm hiểu thông tin về Trường THCS Nguyễn Trãi',
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        {/* Header */}
        <section className="bg-primary text-primary-foreground py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold">Về chúng tôi</h1>
            <p className="text-primary-foreground/90 text-lg mt-4">
              Tìm hiểu lịch sử và sứ mệnh của trường
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-3xl font-bold text-foreground mb-6">Lịch sử thành lập</h2>
              <p className="text-card-foreground mb-6">
                Trường THCS Nguyễn Trãi được thành lập với mục đích cung cấp nền tảng giáo
                dục chất lượng cao cho các em học sinh trong khu vực. Với đội ngũ giáo
                viên tận tâm và trang thiết bị hiện đại, trường đã không ngừng phát triển và
                nâng cao chất lượng giáo dục.
              </p>

              <h2 className="text-3xl font-bold text-foreground mb-6 mt-12">Sứ mệnh</h2>
              <p className="text-card-foreground mb-6">
                Sứ mệnh của chúng tôi là:
              </p>
              <ul className="list-disc list-inside space-y-3 mb-6 text-card-foreground">
                <li>Cung cấp nền tảng giáo dục chất lượng cao</li>
                <li>Phát triển toàn diện về nhân cách, kiến thức và kỹ năng</li>
                <li>Xây dựng môi trường học tập an toàn, thân thiện và năng động</li>
                <li>Nuôi dưỡng tình yêu học tập và tinh thần yêu nước</li>
                <li>Chuẩn bị học sinh cho tương lai thành công</li>
              </ul>

              <h2 className="text-3xl font-bold text-foreground mb-6 mt-12">Tầm nhìn</h2>
              <p className="text-card-foreground mb-6">
                Trở thành một trường giáo dục hàng đầu trong khu vực, nơi học sinh được
                phát triển toàn diện, có đạo đức tốt, kiến thức sâu rộng, kỹ năng ứng dụng
                cao, sẵn sàng đóng góp cho xã hội và đất nước.
              </p>

              <h2 className="text-3xl font-bold text-foreground mb-6 mt-12">Giá trị cốt lõi</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
                {[
                  {
                    title: 'Tính chuyên nghiệp',
                    description: 'Đội ngũ giáo viên có trình độ cao và tâm huyết với nghề',
                  },
                  {
                    title: 'Sáng tạo',
                    description: 'Luôn cập nhật phương pháp giáo dục hiện đại',
                  },
                  {
                    title: 'Trách nhiệm',
                    description: 'Chịu trách nhiệm với sự phát triển của mỗi em học sinh',
                  },
                  {
                    title: 'Cộng đồng',
                    description: 'Xây dựng cộng đồng học tập lành mạnh',
                  },
                ].map((value) => (
                  <div key={value.title} className="p-4 bg-secondary rounded-lg">
                    <h4 className="font-bold text-foreground mb-2">{value.title}</h4>
                    <p className="text-card-foreground text-sm">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-primary text-primary-foreground py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              {[
                { number: '1000+', label: 'Học sinh' },
                { number: '50+', label: 'Giáo viên' },
                { number: '20+', label: 'Năm thành lập' },
                { number: '95%', label: 'Tỉ lệ tốt nghiệp' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-4xl font-bold mb-2">{stat.number}</p>
                  <p className="text-primary-foreground/80">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
