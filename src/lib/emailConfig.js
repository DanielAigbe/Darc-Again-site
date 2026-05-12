import emailjs from 'emailjs-com';

// Initialize EmailJS with your public key
// NOTE: Get these from EmailJS dashboard at https://dashboard.emailjs.com/
const SERVICE_ID = 'service_darc_again';
const TEMPLATE_ID_CONTACT = 'template_contact_form';
const TEMPLATE_ID_ORDER = 'template_order_notification';
const PUBLIC_KEY = 'YOUR_PUBLIC_KEY';

// Initialize EmailJS (only once)
if (PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
  emailjs.init(PUBLIC_KEY);
}

/**
 * Send contact form email to admin
 * @param {Object} data - { name, email, message, interest }
 */
export const sendContactEmail = async (data) => {
  try {
    const response = await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID_CONTACT,
      {
        to_email: 'miraclewonu@gmail.com',
        from_name: data.name,
        from_email: data.email,
        subject: `New Contact: ${data.interest}`,
        message: data.message,
        interest: data.interest,
      },
      PUBLIC_KEY
    );
    console.log('Contact email sent:', response);
    return response;
  } catch (error) {
    console.error('Failed to send contact email:', error);
    throw error;
  }
};

/**
 * Send order notification email to admin
 * @param {Object} data - { orderNumber, customerName, customerEmail, items, total, shippingAddress }
 */
export const sendOrderNotification = async (data) => {
  try {
    const response = await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID_ORDER,
      {
        to_email: 'miraclewonu@gmail.com',
        from_email: data.customerEmail,
        customer_name: data.customerName,
        order_number: data.orderNumber,
        items: JSON.stringify(data.items, null, 2),
        total: data.total,
        shipping_address: data.shippingAddress,
      },
      PUBLIC_KEY
    );
    console.log('Order notification sent:', response);
    return response;
  } catch (error) {
    console.error('Failed to send order notification:', error);
    throw error;
  }
};

/**
 * Send waitlist confirmation email to admin
 * @param {Object} data - { email, name }
 */
export const sendWaitlistEmail = async (data) => {
  try {
    const response = await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID_CONTACT,
      {
        to_email: 'miraclewonu@gmail.com',
        from_name: data.name || 'Waitlist Signup',
        from_email: data.email,
        subject: 'New Waitlist Signup',
        message: `${data.email} joined the waitlist.`,
        interest: 'Waitlist',
      },
      PUBLIC_KEY
    );
    console.log('Waitlist email sent:', response);
    return response;
  } catch (error) {
    console.error('Failed to send waitlist email:', error);
    throw error;
  }
};

export default {
  sendContactEmail,
  sendOrderNotification,
  sendWaitlistEmail,
};
