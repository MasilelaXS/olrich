export const contact = {
  whatsapp: '013 269 0590',
  email: 'info@olrichacademy.co.za',
  street: '10 Konstabel Street',
  town: 'Groblersdal, 0470',
}
export function enquiry(course?: string) {
  const number = contact.whatsapp.replaceAll(' ', '').replace(/^0/, '27')
  const message = course
    ? 'Hello Olrich Academy, I would like to enquire about ' + course + '.'
    : 'Hello Olrich Academy, I would like to speak to admissions.'
  return 'https://wa.me/' + number + '?text=' + encodeURIComponent(message)
}
