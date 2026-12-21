export const contact = {
  whatsapp: '013 269 0590',
  email: 'info@olrichacademy.co.za',
  street: '10 Konstabel Street',
  town: 'Groblersdal, 0470',
  website: 'https://www.olrichacademy.co.za',
}
export const directions =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(contact.street + ', ' + contact.town + ', South Africa')
export function message(course?: string, question?: string) {
  const subject = course
    ? 'I would like to enquire about ' + course + '.'
    : 'I would like to speak to admissions.'
  return ['Hello Olrich Academy,', subject, question].filter(Boolean).join(' ')
}
export function enquiry(course?: string, question?: string) {
  const number = contact.whatsapp.replaceAll(' ', '').replace(/^0/, '27')
  return 'https://wa.me/' + number + '?text=' + encodeURIComponent(message(course, question))
}
export function email(course?: string, question?: string) {
  return (
    'mailto:' +
    contact.email +
    '?subject=' +
    encodeURIComponent(course ? 'Programme enquiry – ' + course : 'Admissions enquiry') +
    '&body=' +
    encodeURIComponent(message(course, question))
  )
}
