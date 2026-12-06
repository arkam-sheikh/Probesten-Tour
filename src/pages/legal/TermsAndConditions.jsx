import React from 'react'
import PolicyPage from '../../components/legal/PolicyPage'

export const termsMetadata = {
  title: "Terms \u0026 Conditions | Travel Booking Policies | ProBesten Tours",
  description: "Read ProBesten Tours’ terms and conditions for tour bookings, payments, cancellations, refunds, visa assistance, travel insurance and customer rights.",
}

const intro = "These Terms and Conditions apply to travel enquiries, quotations and bookings made with ProBesten Tours Private Limited (referred to as “ProBesten Tours”, “we”, “us” or “our”). Read these terms alongside your written quotation, booking confirmation and any supplier conditions shared with you before booking."

const sections = [
  {
    id: 'travel-services',
    title: "Travel Services and Tour Package Inclusions",
    content: <>
      <p>We arrange domestic and international tour packages, customised private and group tours, flights, accommodation, transfers, sightseeing and cruises. We also arrange visa assistance and travel insurance on request.</p>
      <h3>Package Inclusions and Exclusions</h3>
      <p>Your written quotation sets out your itinerary, the services included, optional extras and any charges you need to pay separately. Flights, visa fees, insurance, meals and admission tickets form part of your package only when the quotation expressly includes them.</p>
      <h3>Private and Shared Travel Services</h3>
      <p>Private services are arranged for your travelling party. Shared or seat-in-coach (SIC) services may operate at scheduled times with other travellers. Your quotation or booking confirmation will indicate which arrangement applies to each relevant transfer or excursion.</p>
    </>,
  },
  {
    id: 'booking-confirmation',
    title: "Travel Quotations and Booking Confirmation",
    content: <>
      <p>We prepare quotations using your preferred travel dates, traveller details, current supplier rates and availability at the time. A quotation does not reserve flights, accommodation or other services unless we confirm a reservation hold and its expiry in writing.</p>
      <p>Prices may change before booking confirmation because of availability, fares, exchange rates, taxes or changes you request. If there is a material change, we will explain it and obtain your approval before proceeding at the revised price.</p>
      <p>Your booking is confirmed once we receive the required payment and traveller details and issue written confirmation for the relevant services. Please check the passenger names, travel dates and package inclusions in the confirmation and notify us promptly of any discrepancies.</p>
      <p>Review your quotation and the applicable booking conditions before making a payment. Your acceptance of chargeable services and any later amendments should be recorded in writing.</p>
    </>,
  },
  {
    id: 'prices-and-payments',
    title: "Package Prices, Taxes and Payment Terms",
    content: <>
      <h3>Package Pricing and Applicable Taxes</h3>
      <p>Your quotation will specify the currency, package price, payment schedule and any known charges payable separately. Depending on your booking, these may include Goods and Services Tax (GST), Tax Collected at Source (TCS), local accommodation taxes, cruise gratuities, baggage fees or other supplier charges. If a tax amount is estimated, the final amount will be calculated under the rules applicable to your transaction.</p>
      <h3>Official Payment Methods</h3>
      <p>Make payments only through an official ProBesten Tours payment link or to the company bank account listed in your written payment instructions. If you receive different instructions, verify them using our published contact details before sending any money.</p>
      <h3>Deposits, Instalments and Final Payment</h3>
      <p>We will confirm the booking deposit, instalments and final payment deadline in writing. If an instalment is linked to a visa milestone, the payment schedule will explain what happens if that milestone occurs after the final payment deadline. If a payment becomes overdue, we will explain which services are affected and what options are available.</p>
    </>,
  },
  {
    id: 'booking-amendments',
    title: "Booking Amendments and Changes Requested by You",
    content: <>
      <p>Submit requests to change travel dates, passenger names, destinations, room arrangements or other services in writing. Changes depend on availability and the supplier conditions disclosed for your booking. Fare or rate differences, rebooking fees and cancellation charges may apply.</p>
      <p>Before making a chargeable amendment, we will explain the proposed changes and known costs and obtain your approval.</p>
    </>,
  },
  {
    id: 'cancellations-and-refunds',
    title: "Travel Cancellation and Refund Policy",
    content: <>
      <h3>How to Request a Cancellation</h3>
      <p>To cancel all or part of your booking, email <a href="mailto:info@probestentours.com">info@probestentours.com</a>. Include your booking reference, the names of the travellers affected and the services you wish to cancel. If your departure or a supplier deadline is approaching, please call us as well.</p>
      <h3>Cancellation Charges and Non-Refundable Deposits</h3>
      <p>We calculate cancellation charges in accordance with the booking conditions disclosed before payment and applicable law. Those conditions will identify cancellation deadlines, applicable rates, the amount used to calculate any percentage-based charge and exceptions for individual services. If a non-refundable deposit or token payment applies, the written conditions will explain whether it counts towards the cancellation charge or is charged separately.</p>
      <h3>Refund Eligibility and Processing</h3>
      <p>If you are entitled to a refund, we will explain the calculation, any deductions, the expected processing time and the payment method. Approved refunds will be processed in accordance with applicable law. If we cancel a confirmed service, we will explain the alternatives, refunds and other remedies available to you.</p>
    </>,
  },
  {
    id: 'travel-disruptions',
    title: "Supplier Changes, Force Majeure and Travel Disruptions",
    content: <>
      <p>Airline schedules, hotel availability and attraction opening hours may change, as may other travel services. Severe weather, safety concerns, strikes, government restrictions and other disruptions can also affect your itinerary.</p>
      <p>If a material change affects your confirmed booking, we will notify you as soon as reasonably practicable and explain your options. These may include a suitable alternative, rebooking or a refund, depending on the circumstances. We will disclose any additional costs and obtain your approval before arranging an alternative that involves an extra charge.</p>
    </>,
  },
  {
    id: 'passports-and-visas',
    title: "Passports, Tourist Visa Assistance and Entry Requirements",
    content: <>
      <p>Travellers must provide accurate information and carry the passports, visas, permits and other documents required for their destination and any transit stops. Entry and transit requirements may vary according to nationality, route and travel date. Check the latest requirements with the relevant authorities before departure.</p>
      <h3>Visa Assistance and Visa Fees</h3>
      <p>If visa assistance forms part of your package or is booked separately, we will explain what the service covers and which supporting documents you need. You will not be charged separately for a visa fee that your quotation includes. The quotation will identify any application centre fees, courier charges or optional service fees payable separately.</p>
      <h3>Visa Refusal, Delay or Withdrawal</h3>
      <p>The relevant authorities decide visa applications and determine processing times. If an application is delayed, refused or withdrawn, the written conditions for each service and applicable law will determine how visa-related fees and cancellation charges for the remaining trip are handled.</p>
    </>,
  },
  {
    id: 'flight-hotel-and-activities',
    title: "Flights, Hotel Accommodation and Travel Activities",
    content: <>
      <h3>Flight Ticketing and Airline Conditions</h3>
      <p>The airline’s fare rules determine baggage allowances, check-in deadlines, name corrections, date changes, no-show charges and refund eligibility. Before tickets are issued, check that every passenger’s name matches their travel documents.</p>
      <h3>Hotel Booking Conditions</h3>
      <p>Your booking confirmation specifies the hotel room category, occupancy, meal plan and stay dates. Early check-in, late check-out and adjoining rooms are subject to availability unless confirmed in writing.</p>
      <h3>Transfers, Sightseeing, Cruises and Rail Journeys</h3>
      <p>Transfers, tours, cruises, rail journeys and activities may operate under their own schedules and supplier conditions. Your quotation or confirmation will identify any fixed service duration or overtime charge that applies to a private service.</p>
    </>,
  },
  {
    id: 'insurance-and-requirements',
    title: "Travel Insurance and Special Requirements",
    content: <>
      <h3>Travel Insurance Coverage</h3>
      <p>Your quotation will explain whether travel insurance is included or arranged separately. If you purchase insurance, the insurer’s policy determines the scope of cover, limits, exclusions and claims procedure. Read the policy carefully and check whether insurance is required for your destination, visa or booked service.</p>
      <h3>Accessibility and Special Travel Requirements</h3>
      <p>Let us know about accessibility, mobility, dietary or other requirements before booking. This allows us to check what the relevant suppliers can accommodate.</p>
    </>,
  },
  {
    id: 'responsibilities-and-rights',
    title: "Our Responsibilities, Applicable Law and Consumer Rights",
    content: <>
      <p>We will take reasonable care when arranging the services we agree to provide and when communicating important booking information. If a third party delivers a service, the supplier conditions disclosed for that service also apply, subject to applicable law.</p>
      <p>If a problem arises during your trip, contact us promptly and, where practical, notify the relevant supplier so that we can help. Nothing in these Terms limits your rights or remedies under applicable consumer protection law, including access to a competent consumer authority or forum.</p>
      <p>These Terms are governed by applicable Indian law, without limiting any mandatory consumer rights or remedies available to you under applicable law.</p>
    </>,
  },
  {
    id: 'website-use-and-privacy',
    title: "Website Use and Privacy Policy",
    content: <>
      <p>Use our website and enquiry forms lawfully, provide accurate information and keep your personalised quotation links and booking documents private.</p>
      <p>Our <a href="/privacy-policy/">Privacy Policy</a> explains how we handle personal information provided in connection with enquiries, bookings, visa assistance and payments.</p>
    </>,
  },
  {
    id: 'contact-and-complaints',
    title: "Contact, Complaints and Grievance Redressal",
    content: <>
      <p>For enquiries, booking changes, cancellations, refunds or complaints, contact us with your quotation or booking reference and a brief description of the matter.</p>
      <address>
        <p><strong>ProBesten Tours Private Limited</strong></p>
        <p>Plot No. 72, 3rd Floor, Pocket 4 &amp; 5, opposite Maxfort School, Sector 23, Rohini, New Delhi, Delhi 110085, India</p>
        <p>Email · <a href="mailto:info@probestentours.com">info@probestentours.com</a></p>
        <p>Phone · <a href="tel:+917011516551">+91 70115 16551</a></p>
        <p>Website: <a href="/">www.probestentours.com</a></p>
      </address>
      <p>We handle complaints in accordance with applicable consumer protection requirements and follow statutory grievance redressal timelines where they apply.</p>
    </>,
  },
  {
    id: 'updates',
    title: "Updates to These Terms and Conditions",
    content: <>
      <p>The effective date identifies the version of these Terms that is in force. We will publish any updates on this page. Updates will not change the conditions of a previously confirmed booking unless permitted by applicable law or agreed with the customer.</p>
    </>,
  },
]

export default function TermsAndConditions() {
  return <PolicyPage title="Terms and Conditions – ProBesten Tours" intro={intro} sections={sections}
    quickLinks={[
      ['Booking', 'booking-confirmation'],
      ['Payment', 'prices-and-payments'],
      ['Cancellations and refunds', 'cancellations-and-refunds'],
      ['Passports and visas', 'passports-and-visas'],
    ]} />
}
