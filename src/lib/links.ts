export const mailtoLink = (email: string, subject = 'Brand collaboration enquiry'): string =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}`
