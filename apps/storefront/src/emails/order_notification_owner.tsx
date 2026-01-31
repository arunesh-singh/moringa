import {
   Body,
   Button,
   Column,
   Container,
   Head,
   Heading,
   Hr,
   Html,
   Img,
   Link,
   Preview,
   Row,
   Section,
   Tailwind,
   Text,
} from '@react-email/components'

interface VercelInviteUserEmailProps {
   orderNum?: string
   payable?: string
   id?: string
}

const baseUrl = process.env.VERCEL_URL
   ? `https://${process.env.VERCEL_URL}`
   : ''

export const VercelInviteUserEmail = ({
   orderNum = '0',
   payable = '0',
   id = 'My Project',
}: VercelInviteUserEmailProps) => {
   const previewText = `Order #${orderNum} was created was created with a value of ₹${payable}.`
   const orderLink = process.env.NEXT_PUBLIC_URL + `/orders/${id}`
   return (
      <Html>
         <Head />
         <Preview>{previewText}</Preview>
         <Tailwind>
            <Body className="bg-white my-auto mx-auto font-sans">
               <Container className="border border-solid border-[#eaeaea] rounded my-10 mx-auto p-5 w-166.25">
                  <Section className="mt-8">
                     <Img
                        src={`${baseUrl}/static/vercel-logo.png`}
                        width="40"
                        height="37"
                        alt="Vercel"
                        className="my-0 mx-auto"
                     />
                  </Section>
                  <Heading className="text-black text-[24px] font-normal text-center p-0 my-7.5 mx-0">
                     Check the order.
                  </Heading>
                  <Text className="text-black text-[14px] leading-6">
                     Hello!
                  </Text>
                  <Text className="text-black text-[14px] leading-6">
                     Order #{orderNum} was created was created with a value of ₹
                     {payable}.
                  </Text>

                  <Section className="text-center mt-8 mb-8">
                     <Button
                        className="px-20 py-12 bg-[#000000] rounded text-white text-[12px] font-semibold no-underline text-center"
                        href={orderLink}
                     >
                        See the order.
                     </Button>
                  </Section>
                  <Text className="text-black text-[14px] leading-6">
                     or copy and paste this URL into your browser:{' '}
                     <Link
                        href={orderLink}
                        className="text-blue-600 no-underline"
                     >
                        {orderLink}
                     </Link>
                  </Text>
                  <Hr className="border border-solid border-[#eaeaea] my-6.5 mx-0 w-full" />
                  <Text className="text-[#666666] text-[12px] leading-6">
                     If you were not expecting this invitation, you can ignore
                     this email. If you are concerned about your account's
                     safety, please reply to this email to get in touch with us.
                  </Text>
               </Container>
            </Body>
         </Tailwind>
      </Html>
   )
}

export default VercelInviteUserEmail
