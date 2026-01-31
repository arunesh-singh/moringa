import Footer from '@/components/native/Footer'
import Header from '@/components/native/nav/parent'

export default async function DashboardLayout({
   children,
}: {
   children: React.ReactNode
}) {
   return (
      <>
         <Header />
         <div className="px-[1.4rem] md:px-16 lg:px-24 xl:px-32 2xl:px-48">
            {children}
         </div>
         <Footer />
      </>
   )
}
