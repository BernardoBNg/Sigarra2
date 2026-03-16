import Header from '@/components/Header';
import Breadcrumb from '@/components/Breadcrumb';
import StudentProfile from '@/components/StudentProfile';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-black-pearl text-white">
      <Header />
      <Breadcrumb />
      <main className="bg-white text-black">
        <StudentProfile />
      </main>
      <Footer />
    </div>
  );
}
