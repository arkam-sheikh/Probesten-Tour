import React from 'react'
import PolicyPage from '../../components/legal/PolicyPage'

const sections = [
  {
    id: 'scope',
    title: 'Who we are and when this policy applies',
    content: <>
      <p>ProBesten Tours Private Limited (“ProBesten Tours”, “we”, “us” or “our”) is a travel company based in New Delhi, India.</p>
      <p>This policy explains how we collect, use, share and retain personal information when you visit our website or a landing page that links to this policy, submit an enquiry through a website or advertising form, contact us by phone, email or WhatsApp, visit our office, or request or book a travel service with us. It also explains how to contact us about your information.</p>
    </>,
  },
  {
    id: 'enquiries',
    title: 'Enquiries and quotations',
    content: <>
      <p>When you ask us to plan a trip or prepare a quotation, we may collect your name, phone or WhatsApp number, email address, preferred destination, travel dates, group size, room requirements, budget and travel preferences. We receive this information from you, from a person enquiring on your behalf, or through the enquiry platform you use.</p>
      <p>We use these details to respond to your request, discuss your travel plans, check availability, prepare itineraries and quotations, and follow up about your enquiry. We may keep an enquiry and quotation record in our customer management system, along with relevant correspondence and updates. A quotation may include a reference number, your itinerary, proposed services and pricing.</p>
      <p>Please keep personalised quotation links private and share them only with people involved in your travel plans.</p>
    </>,
  },
  {
    id: 'bookings',
    title: 'Bookings and information about other travellers',
    content: <>
      <p>When you proceed with a booking, we may need additional details to issue tickets, reserve accommodation or arrange other services. Depending on the service and supplier requirements, these may include each traveller’s legal name, date of birth, nationality, passport or other identification details, contact information and booking preferences. We may also ask for information about dietary or accessibility needs if you request arrangements that require it.</p>
      <p>If you provide information about another traveller, please make sure you are authorised to share it and direct them to this policy. They can contact us directly about the information we hold. Where applicable, we provide privacy information to travellers whose details we receive from someone else.</p>
    </>,
  },
  {
    id: 'visa-assistance',
    title: 'Visa assistance and supporting documents',
    content: <>
      <p>If you request visa assistance, we may ask for documents required for the relevant destination and application. These may include passport copies, photographs, travel history, an itinerary, proof of employment or funds, and other supporting documents requested by the relevant authority.</p>
      <p>We use these documents to help prepare or submit the application, respond to requests for information, and communicate application updates. Where required, we share relevant information with the embassy, consulate, visa application centre or authorised processing partner involved in your application.</p>
      <p>Please wait for our document submission instructions before sending passport copies, financial records or other supporting documents. These documents should only be submitted for the specific application or service that requires them.</p>
    </>,
  },
  {
    id: 'payments',
    title: 'Payments, refunds and tax records',
    content: <>
      <p>When you make a payment, we may process the payer’s name, billing details, payment amount, payment method, transaction reference and payment status. We use this information to verify payments, reconcile bank transfers, issue receipts and invoices, and handle refunds or payment disputes. If a refund requires bank details, we use those details to process the refund.</p>
      <p>Payments made through a payment link are processed through the relevant payment provider. Please enter card details on the provider’s payment page. Keep your card PIN, CVV, passwords and one-time passwords private.</p>
      <p>For bookings where Tax Collected at Source (TCS) or another tax reporting requirement applies, we may request your Permanent Account Number (PAN) and related details for tax processing, reporting and recordkeeping. Please provide tax information only when requested for the applicable transaction.</p>
    </>,
  },
  {
    id: 'sharing',
    title: 'Who we share information with',
    content: <>
      <p>We share information relevant to the service you request and the recipient’s role. Depending on your enquiry or booking, recipients may include:</p>
      <ul>
        <li>Travel suppliers such as airlines, hotels, rail and cruise operators, ground operators, guides and transport providers, to check availability, issue tickets and deliver booked services.</li>
        <li>Visa and insurance providers where you request the relevant service or where information is required to process an application, policy or claim.</li>
        <li>Business service providers such as customer management, hosting, email, messaging and payment providers, to support our operations and communications.</li>
        <li>Public authorities and professional advisers where necessary for visa processing, applicable legal or tax obligations, or the handling of claims and disputes.</li>
      </ul>
      <p>Personal information may be processed in India and shared with recipients in your destination or other countries involved in providing your services. For example, an overseas hotel may receive guest names and stay dates to confirm a reservation. Where applicable law requires safeguards for an international transfer, we apply the safeguards required for that transfer.</p>
    </>,
  },
  {
    id: 'marketing-and-tracking',
    title: 'Service messages, marketing and website tracking',
    content: <>
      <p>We may contact you by phone, email or WhatsApp to respond to your enquiry, send a quote, confirm a booking or payment, provide travel documents, or update you about a visa application or itinerary. These messages relate to the service you requested.</p>
      <p>If you opt in to receive promotional offers or newsletters, you can unsubscribe using the link in the message where available, or contact us using the details below. We may still send messages needed to manage your enquiry or booking.</p>
      <p>Our website and landing pages may use cookies or similar technologies to remember preferences and support site operation. Where enabled, optional analytics and advertising tools help us understand how visitors use a page and measure campaign performance. Use the cookie preferences on the relevant site or landing page to manage optional technologies where offered. Where consent is required, optional tracking is subject to your choice.</p>
    </>,
  },
  {
    id: 'retention-and-security',
    title: 'How long we keep information and how we protect it',
    content: <>
      <p>We retain personal information according to the purpose for which we collected it, the status of your enquiry or booking, and applicable legal, tax and recordkeeping obligations.</p>
      <table className="policy-retention">
        <thead>
          <tr><th scope="col">Record type</th><th scope="col">How we determine retention</th></tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Enquiries and quotations that do not become bookings</th>
            <td>We consider whether the enquiry is still active and whether related follow-up or correspondence is outstanding.</td>
          </tr>
          <tr>
            <th scope="row">Bookings, vouchers and customer support records</th>
            <td>We keep records needed to deliver the trip and handle post-trip support, refunds, complaints or disputes.</td>
          </tr>
          <tr>
            <th scope="row">Passport copies and visa supporting documents</th>
            <td>We assess retention separately based on the application, any related follow-up and any requirement to retain particular documents.</td>
          </tr>
          <tr>
            <th scope="row">Invoices, payment records and tax information</th>
            <td>We retain records for applicable accounting, tax and legal requirements and to resolve payment disputes where relevant.</td>
          </tr>
        </tbody>
      </table>
      <p>We take reasonable steps to protect personal information against unauthorised access, disclosure, alteration or loss. If you believe a personalised quote, booking document or link has reached someone who should not have it, contact us so we can review the issue.</p>
    </>,
  },
  {
    id: 'children',
    title: 'Children and family bookings',
    content: <>
      <p>Travel enquiries and bookings involving children should be submitted by a parent, legal guardian or an adult authorised to act on the child’s behalf. We may collect a child traveller’s name, age, date of birth or travel document details where needed for a fare, reservation, visa application or other requested service. Where applicable law requires consent from a parent or lawful guardian, we obtain it before processing the child’s information.</p>
      <p>If you believe a child’s information was provided without appropriate authorisation, please contact us so we can review it.</p>
    </>,
  },
  {
    id: 'privacy-requests',
    title: 'Privacy requests, complaints and policy updates',
    content: <>
      <p>You can contact us to request access to or correction of your personal information, ask for deletion, withdraw consent where processing relies on it, or raise a privacy concern. The rights available to you depend on applicable law and the circumstances of your request. We may ask for information needed to verify your identity or authority to act for another traveller. Some records may need to be kept to meet legal or tax obligations or to resolve a dispute.</p>
      <address>
        <p><strong>ProBesten Tours Private Limited</strong></p>
        <p>Plot No. 72, 3rd Floor, Pocket 4 &amp; 5, opposite Maxfort School, Sector 23, Rohini, New Delhi, Delhi 110085, India</p>
        <p>Email · <a href="mailto:info@probestentours.com">info@probestentours.com</a></p>
        <p>Phone · <a href="tel:+917011516551">+91 70115 16551</a></p>
      </address>
      <p>We may update this policy when our services, data handling practices or applicable requirements change. We will post the updated policy on this page with its effective date.</p>
    </>,
  },
]

export default function PrivacyPolicy() {
  return <PolicyPage title="Privacy Policy" sections={sections} />
}
