/*
 * NMK demo website - Contact us form -> Creatio Lead.
 * Uses Creatio's standard web form (Landing pages and web forms: "NMK website - Contact us").
 * No secrets here: Creatio only accepts submissions for this landing from the allowed website domain.
 * Lead defaults (Source = Website form, Customer need = Need for our products) are set on the web form in Creatio.
 */
(function () {
  var config = {
    fields: {
      "Name": "#fullName",        // Lead contact name (First + Last)
      "Email": "#email",
      "MobilePhone": "#mobile",
      "Commentary": "#query"      // The visitor's query
    },
    contactFields: {
      "FullName": "#fullName",
      "Phone": "#mobile",
      "Email": "#email"
    },
    customFields: {},
    landingId: "ea9d77d5-116a-4665-870e-c4e981cb74cc",
    serviceUrl: "https://14-91120261-se-m-se-demo.creatio.com/0/ServiceModel/GeneratedObjectWebFormService.svc/SaveWebFormObjectData",
    redirectUrl: ""
  };

  var form = document.getElementById("contactForm");
  var msg = document.getElementById("formMsg");
  var button = form.querySelector("button[type=submit]");

  function show(text, cls) {
    msg.textContent = text;
    msg.className = "form-msg " + (cls || "");
  }

  function done() {
    button.disabled = false;
    button.textContent = "Send";
  }

  config.onSuccess = function (res) {
    done();
    if (res && res.resultCode === 0) {
      form.reset();
      show("Thank you! Your query has been sent. Our team will contact you soon.", "ok");
    } else {
      show("Sorry, we could not send your query. Please try again.", "err");
      if (window.console) { console.warn("Creatio web form response", res); }
    }
  };
  config.onError = function () {
    done();
    show("Sorry, we could not send your query. Please check your connection and try again.", "err");
  };

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var first = document.getElementById("firstName").value.trim();
    var last = document.getElementById("lastName").value.trim();
    var email = document.getElementById("email");
    var mobile = document.getElementById("mobile");
    var query = document.getElementById("query").value.trim();

    if (!first || !last || !query || !email.value.trim() || !mobile.value.trim()) {
      show("Please fill in all fields.", "err");
      return;
    }
    if (!email.checkValidity()) { show("Please enter a valid email address.", "err"); email.focus(); return; }
    if (!mobile.checkValidity()) { show("Please enter a valid mobile number with country code.", "err"); mobile.focus(); return; }

    document.getElementById("fullName").value = first + " " + last;
    button.disabled = true;
    button.textContent = "Sending...";
    show("");
    try {
      landing.createObjectFromLanding(config);
    } catch (err) {
      config.onError();
    }
  });

  if (window.jQuery && window.landing) {
    jQuery(function () { landing.initLanding(config); });
  }
})();
