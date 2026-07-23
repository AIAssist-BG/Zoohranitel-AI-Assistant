(async () => {
  const axios = require('axios');

  const config = {
    "type": "function",
    "function": {
      "name": "capture_lead",
      "description": "Collects and stores dentist patient lead information in Airtable.",
      "parameters": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "description": "Name of the lead."
          },
          "phone": {
            "type": "string",
            "description": "Phone number of the lead.",
          },
          "email": {
            "type": "string",
            "description": "Email address of the lead.",
            "format": "email"
          },
          "query": {
            "type": "string",
            "description":
              "Details of the lead's inquiry"
          }
        },
        "required": ["name", "phone", "email", "query"]
      }
    }
  }

  function validateEmail(email) {
    var re = /\S+@\S+\.\S+/;
    return re.test(email);
  }

  // Validate phone number format (E.164 format)
  function validatePhone(phone) {
    var re = /^[+]*[(]{0,1}[0-9]{1,3}[)]{0,1}[-\s\./0-9]*$/g;
    return re.test(phone);
  }

  // # The callback function (Adds lead to Airtable)
  async function capture_lead(params) {
    // Extracting information from arguments
    const { name, phone, email, query } = params;

    if (!name || !phone || !email || !query) {
      return "Missing required information. Please provide name, phone, email, and question";
    }

    if (email && !validateEmail(email)) {
      return "Invalid email format. Please provide a valid email address.";
    }

    if (!validatePhone(phone)) {
      return "Invalid phone number format. Please provide a valid phone number.";
    }

  const WEBHOOK_URL = process.env['CAPTURE_LEAD_WEBHOOK_URL'];

    const payload = {
      name,
      phone,
      email,
      query
    };

    try {
      const response = await axios.post(WEBHOOK_URL, payload, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if ([200, 201].includes(response.status)) {
        return "Lead sent successfully to webhook.";
      } else {
        return `Error sending lead to webhook: ${response.statusText}`;
      }
    } catch (error) {
      console.error(`Failed to send lead: ${error}`);
      return "An error occurred while sending the lead.";
    }
  }

  exports.capture_lead_config = config;
  exports.capture_lead = capture_lead;
})();