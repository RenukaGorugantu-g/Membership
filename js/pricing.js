// import { supabase } from "/js/supabaseClient.js";

// async function mockUpgradeToPro() {
//   const { data: sessionData, error: sessionError } = await supabase.auth.getSession();

//   if (sessionError) {
//     alert(sessionError.message);
//     return;
//   }

//   const user = sessionData?.session?.user;

//   if (!user) {
//     alert("Please log in first.");
//     window.location.href = "/login.html";
//     return;
//   }

//   const { error } = await supabase
//     .from("members")
//     .update({ membership_type: "pro" })
//     .eq("id", user.id);

//   if (error) {
//     alert(error.message);
//     return;
//   }

//   window.location.href = "/tools-resources.html";
// }

// document.addEventListener("DOMContentLoaded", () => {
//   const upgradeBtn = document.getElementById("mock-upgrade-btn");

//   if (upgradeBtn) {
//     upgradeBtn.addEventListener("click", mockUpgradeToPro);
//   }
// });


// import { supabase } from "/js/supabaseClient.js";

// const EDGE_BASE = "https://fgxhodoxndzfoczrxskz.supabase.co/functions/v1";
// const PLAN_AMOUNT = 49900;
// const PLAN_AMOUNT = 100;// ₹499.00 in paise
// const PLAN_CURRENCY = "INR";
// const PLAN_CODE = "pro_yearly";
// const RAZORPAY_KEY_ID = "rzp_live_jOXWfiSjhOX7IX";

// function setStatus(message) {
//   const el = document.getElementById("pricing-status");
//   if (el) el.textContent = message;
// }

// async function getAccessToken() {
//   const { data, error } = await supabase.auth.getSession();

//   if (error) {
//     console.error("Session error:", error);
//     return null;
//   }

//   const token = data?.session?.access_token || null;
//   console.log("ACCESS TOKEN:", token);

//   return token;
// }

// async function openCheckout(orderPayload) {
//   const { data: sessionData, error } = await supabase.auth.getSession();

//   if (error) {
//     console.error("Session read error:", error);
//     setStatus("Unable to read session.");
//     return;
//   }

//   const user = sessionData?.session?.user;

//   const options = {
//     key: RAZORPAY_KEY_ID,
//     amount: orderPayload.amount,
//     currency: orderPayload.currency,
//     name: "LXD Guild",
//     description: "Pro Membership - Annual",
//     order_id: orderPayload.order_id,
//     prefill: {
//       email: user?.email || ""
//     },
//     theme: {
//       color: "#127d66"
//     },
//     handler: async function (response) {
//       try {
//         setStatus("Verifying payment...");

//         const token = await getAccessToken();

//         if (!token) {
//           setStatus("Session expired. Please log in again.");
//           window.location.href = "/login.html";
//           return;
//         }

//         const verifyRes = await fetch(`${EDGE_BASE}/verify-razorpay-payment`, {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             "Authorization": `Bearer ${token}`
//           },
//           body: JSON.stringify({
//             razorpay_order_id: response.razorpay_order_id,
//             razorpay_payment_id: response.razorpay_payment_id,
//             razorpay_signature: response.razorpay_signature
//           })
//         });

//         const verifyData = await verifyRes.json();

//         if (!verifyRes.ok) {
//           console.error("Verify payment failed:", verifyData);
//           setStatus(verifyData.error || "Payment verification failed.");
//           return;
//         }

//         setStatus("Payment successful. Your Pro membership is active.");
//         window.location.href = "/tools-resources.html";
//       } catch (err) {
//         console.error("Verification error:", err);
//         setStatus("Something went wrong while verifying payment.");
//       }
//     },
//     modal: {
//       ondismiss: function () {
//         setStatus("Payment window closed.");
//       }
//     }
//   };

//   const rzp = new Razorpay(options);
//   rzp.open();
// }

// async function startPayment() {
//   try {
//     const token = await getAccessToken();
//     console.log("TOKEN SENT:", token);

//     if (!token) {
//       alert("User not logged in properly. Please login again.");
//       window.location.href = "/login.html";
//       return;
//     }

//     setStatus("Creating payment order...");

//     const res = await fetch(`${EDGE_BASE}/create-razorpay-order`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         "Authorization": `Bearer ${token}`
//       },
//       body: JSON.stringify({
//         amount: PLAN_AMOUNT,
//         currency: PLAN_CURRENCY,
//         plan_code: PLAN_CODE
//       })
//     });

//     const data = await res.json();

//     if (!res.ok) {
//       console.error("Create order failed:", data);
//       setStatus(data.error || "Unable to create order.");
//       return;
//     }

//     await openCheckout(data);
//   } catch (err) {
//     console.error("Start payment error:", err);
//     setStatus("Something went wrong while starting payment.");
//   }
// }

// document.addEventListener("DOMContentLoaded", () => {
//   const button = document.getElementById("buy-pro-btn");

//   if (button) {
//     button.addEventListener("click", () => {
//       console.log("BUTTON CLICKED");
//       startPayment();
//     });
//   }
// });

import { supabase } from "/js/supabaseClient.js";

const EDGE_BASE = "https://fgxhodoxndzfoczrxskz.supabase.co/functions/v1";
const PLAN_AMOUNT = 100; // test amount in paise
const PLAN_CURRENCY = "INR";
const PLAN_CODE = "pro_yearly";
const RAZORPAY_KEY_ID = "rzp_live_jOXWfiSjhOX7IX";

function setStatus(message) {
  const el = document.getElementById("pricing-status");
  if (el) el.textContent = message;
}

function setButtonState({ text, disabled }) {
  const button = document.getElementById("buy-pro-btn");
  if (!button) return;
  button.textContent = text;
  button.disabled = disabled;
  button.style.opacity = disabled ? "0.6" : "1";
  button.style.cursor = disabled ? "not-allowed" : "pointer";
}

function formatDate(dateString) {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

async function getAccessToken() {
  const { data, error } = await supabase.auth.getSession();

  if (error) {
    console.error("Session error:", error);
    return null;
  }

  return data?.session?.access_token || null;
}

async function getMembershipStatus() {
  try {
    const token = await getAccessToken();

    if (!token) {
      return { loggedIn: false, isActivePro: false };
    }

    const res = await fetch(`${EDGE_BASE}/get-membership-status`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      }
    });

    const data = await res.json();

    if (!res.ok) {
      console.error("Membership status check failed:", data);
      return { loggedIn: true, isActivePro: false };
    }

    return {
      loggedIn: true,
      isActivePro: data.isActivePro,
      membership_type: data.membership_type,
      pro_expires_at: data.pro_expires_at || null
    };
  } catch (err) {
    console.error("Error checking membership:", err);
    return { loggedIn: true, isActivePro: false };
  }
}

async function syncPricingButton() {
  const status = await getMembershipStatus();

  if (!status.loggedIn) {
    setButtonState({ text: "Login to Upgrade", disabled: false });
    setStatus("Please log in to continue.");
    return;
  }

  if (status.isActivePro) {
    setButtonState({ text: "Pro Membership Active", disabled: true });
    setStatus(`Your Pro plan is active until ${formatDate(status.pro_expires_at)}.`);
    return;
  }

  setButtonState({ text: "Pay with Razorpay", disabled: false });
  setStatus("");
}

async function openCheckout(orderPayload) {
  const { data: sessionData, error } = await supabase.auth.getSession();

  if (error) {
    console.error("Session read error:", error);
    setStatus("Unable to read session.");
    return;
  }

  const user = sessionData?.session?.user;

  const options = {
    key: RAZORPAY_KEY_ID,
    amount: orderPayload.amount,
    currency: orderPayload.currency,
    name: "LXD Guild",
    description: "Pro Membership - Annual",
    order_id: orderPayload.order_id,
    prefill: {
      email: user?.email || ""
    },
    theme: {
      color: "#127d66"
    },
    handler: async function (response) {
      try {
        setStatus("Verifying payment...");

        const token = await getAccessToken();

        if (!token) {
          setStatus("Session expired. Please log in again.");
          window.location.href = "/login.html";
          return;
        }

        const verifyRes = await fetch(`${EDGE_BASE}/verify-razorpay-payment`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature
          })
        });

        const verifyData = await verifyRes.json();

        if (!verifyRes.ok) {
          console.error("Verify payment failed:", verifyData);
          setStatus(verifyData.error || "Payment verification failed.");
          return;
        }

        setButtonState({ text: "Pro Membership Active", disabled: true });
        setStatus("Payment successful. Your Pro membership is active.");
        
        setTimeout(() => {
          window.location.href = "/tools-resources.html";
        }, 1200);
      } catch (err) {
        console.error("Verification error:", err);
        setStatus("Something went wrong while verifying payment.");
      }
    },
    modal: {
      ondismiss: function () {
        setStatus("Payment window closed.");
      }
    }
  };

  const rzp = new Razorpay(options);
  rzp.open();
}

async function startPayment() {
  try {
    const token = await getAccessToken();

    if (!token) {
      alert("User not logged in properly. Please login again.");
      window.location.href = "/login.html";
      return;
    }

    // extra front-end protection
    const membership = await getMembershipStatus();
    if (membership.isActivePro) {
      setButtonState({ text: "Pro Membership Active", disabled: true });
      setStatus(`Your Pro plan is already active until ${formatDate(membership.pro_expires_at)}.`);
      return;
    }

    setStatus("Creating payment order...");

    const res = await fetch(`${EDGE_BASE}/create-razorpay-order`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        amount: PLAN_AMOUNT,
        currency: PLAN_CURRENCY,
        plan_code: PLAN_CODE
      })
    });

    const data = await res.json();

    if (!res.ok) {
      console.error("Create order failed:", data);

      if (res.status === 409) {
        setButtonState({ text: "Pro Membership Active", disabled: true });
      }

      setStatus(data.error || "Unable to create order.");
      return;
    }

    await openCheckout(data);
  } catch (err) {
    console.error("Start payment error:", err);
    setStatus("Something went wrong while starting payment.");
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  const button = document.getElementById("buy-pro-btn");

  await syncPricingButton();

  if (button) {
    button.addEventListener("click", async () => {
      if (button.disabled) return;

      const currentText = button.textContent?.trim().toLowerCase();
      if (currentText === "login to upgrade") {
        window.location.href = "/login.html";
        return;
      }

      await startPayment();
    });
  }
});

