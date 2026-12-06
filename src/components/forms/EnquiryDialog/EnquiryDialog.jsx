import React from 'react'
import Icon from '../../common/Icon/Icon'
export default function EnquiryDialog({ dialog, setPanel, panel, request, review, reviewHeading, setReview, whatsapp, sendQuote, openQuote }) {
  return <dialog ref={dialog} className="travel-dialog" onClose={() => { if (!dialog.current.open) setPanel(null) }} onClick={(event) => { if (event.target === dialog.current) setPanel(null) }} aria-labelledby="dialog-title">
        <div className="dialog-content">
          <button className="dialog-close" aria-label="Close" onClick={() => setPanel(null)}><Icon name="close" /></button>
          {panel === 'quote' ? <>
            <h2 id="dialog-title">{request.Service ? request.Service + ' enquiry' : 'Plan your trip'}</h2><p>Share your preferences with our team on WhatsApp.</p>
            {review && <div className="quote-review">
              <h3 ref={reviewHeading} tabIndex={-1}>Review your enquiry</h3><pre>{review}</pre>
              <button type="button" className="text-button" onClick={() => setReview(null)}>Edit details</button>
              <a className="btn" href={whatsapp + '?text=' + encodeURIComponent(review)} target="_blank" rel="noreferrer">Continue to WhatsApp <Icon name="diagonal" size={18} /></a>
            </div>}
            <form className="quote-form" hidden={Boolean(review)} onSubmit={sendQuote}>
              {request.Service && <input type="hidden" name="Service" value={request.Service} />}
              {request['Trip type'] && <input type="hidden" name="Trip type" value={request['Trip type']} />}
              {request.Package && <input type="hidden" name="Package" value={request.Package} />}
              <label>Full name<input name="Name" autoComplete="name" required maxLength={100} /></label>
              <label>Email<input name="Email" type="email" autoComplete="email" maxLength={160} /></label>
              <label>Phone with country code<input name="Phone" type="tel" autoComplete="tel" maxLength={25} /></label>
              <label>Destination<input name="Destination" required defaultValue={request.Destination} maxLength={100} /></label>
              <label>Departure city<input name="Departure city" required maxLength={100} /></label>
              <label>Travel month<input name="Travel month" defaultValue={request['Travel month']} maxLength={50} /></label>
              <label>Travellers<input name="Travellers" placeholder="e.g. 2 adults, 1 child" defaultValue={request.Travellers} maxLength={80} /></label>
              <label className="full">Budget per person (₹)<input name="Budget per person (INR)" type="number" min="1" max="99999999" /></label>
              <label>Adults<input name="Adults" type="number" min="1" max="100" /></label>
              <label>Children<input name="Children" type="number" min="0" max="100" /></label>
              <label className="full">Trip preferences<input name="Trip preferences" defaultValue={request['Trip preferences']} maxLength={250} placeholder="Optional" /></label>
              <button className="btn full">Review enquiry <Icon name="diagonal" size={18} /></button>
            </form>
          </> : panel && <>
            <p className="eyebrow">{panel.area}</p><h2 id="dialog-title">{panel.name}</h2>
            {panel.duration && <p><strong>{panel.duration}</strong></p>}<p>{panel.route}</p><p>{panel.note}</p>
            <button className="btn" onClick={() => openQuote({ Destination: panel.route, Package: panel.name })}>Get a quote <Icon name="arrow" size={18} /></button>
          </>}
        </div>
      </dialog>
}
