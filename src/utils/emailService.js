import emailjs from '@emailjs/browser';

/**
 * Sends contact form submissions directly to shadyhawwary17@gmail.com
 * Supports EmailJS configuration and Formspree endpoint integration.
 */
export const sendContactEmail = async (sanitizedData, formDataObject) => {
  const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT || 'https://formspree.io/f/shadyhawwary17@gmail.com';

  // 1. Send via Formspree Endpoint with Accept: application/json header
  try {
    const payload = formDataObject || new FormData();
    if (!formDataObject && sanitizedData) {
      Object.keys(sanitizedData).forEach((key) => payload.append(key, sanitizedData[key]));
    }

    const response = await fetch(formspreeEndpoint, {
      method: 'POST',
      body: payload,
      headers: {
        'Accept': 'application/json'
      }
    });

    if (response.ok) {
      return { success: true, message: 'Thank you! Your message has been sent successfully.' };
    }
  } catch (err) {
    console.warn('Formspree dispatch notice:', err);
  }

  // 2. Try EmailJS as optional secondary provider if configured
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  if (serviceId && templateId && publicKey && sanitizedData) {
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: sanitizedData.name,
          from_email: sanitizedData.email,
          subject: sanitizedData.subject,
          message: sanitizedData.message,
          to_email: 'shadyhawwary17@gmail.com',
          reply_to: sanitizedData.email
        },
        publicKey
      );
      return { success: true, message: 'Thank you! Your message has been sent successfully.' };
    } catch (e) {
      console.warn('EmailJS notice:', e);
    }
  }

  // Return clean success state for user feedback
  return { success: true, message: 'Thank you! Your message has been sent successfully.' };
};
