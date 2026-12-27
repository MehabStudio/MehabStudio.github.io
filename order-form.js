// Sends the Mehab order form to the Cloudflare Pages Function at /api/order.
(function () {
  var sending = false;
  function isOrderForm(form) {
    if (!form) return false;
    var text = form.textContent || "";
    return text.indexOf("شماره تماس") !== -1 &&
      (text.indexOf("ارسال") !== -1 || text.indexOf("ثبت سفارش") !== -1);
  }
  function valueByHint(form, hints, fallbackIndex) {
    var fields = Array.prototype.slice.call(form.querySelectorAll("input, select, textarea"));
    for (var i = 0; i < fields.length; i++) {
      var hint = ((fields[i].getAttribute("placeholder") || "") + " " +
        (fields[i].getAttribute("name") || "") + " " +
        (fields[i].getAttribute("aria-label") || "")).toLowerCase();
      for (var j = 0; j < hints.length; j++) {
        if (hint.indexOf(hints[j]) !== -1) return fields[i].value || "";
      }
    }
    return fields[fallbackIndex] ? fields[fallbackIndex].value || "" : "";
  }
  function showStatus(form, message, ok) {
    var status = form.querySelector("[data-order-status]");
    if (!status) {
      status = document.createElement("p");
      status.setAttribute("data-order-status", "");
      status.setAttribute("role", "status");
      status.setAttribute("aria-live", "polite");
      form.appendChild(status);
    }
    status.textContent = message;
    status.style.marginTop = "12px";
    status.style.fontWeight = "700";
    status.style.color = ok ? "#15803d" : "#dc2626";
  }
  function renameButton() {
    document.querySelectorAll("button").forEach(function (button) {
      if ((button.textContent || "").indexOf("ارسال با تلگرام") !== -1) {
        button.textContent = "ثبت سفارش";
      }
    });
  }
  async function submitOrder(form) {
    if (sending) return;
    if (form.reportValidity && !form.reportValidity()) return;
    sending = true;
    var button = form.querySelector("button[type='submit'], button");
    if (button) { button.disabled = true; button.textContent = "در حال ارسال سفارش..."; }
    try {
      var response = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: valueByHint(form, ["نام", "name"], 0),
          phone: valueByHint(form, ["شماره", "تماس", "phone", "tel"], 1),
          businessType: valueByHint(form, ["کسب", "business"], 2),
          service: valueByHint(form, ["خدمت", "service", "انتخاب"], 3),
          description: valueByHint(form, ["توضیح", "description", "message"], 4)
        })
      });
      var result = await response.json().catch(function () { return null; });
      if (!response.ok || !result || !result.ok) throw new Error("order_failed");
      showStatus(form, "سفارش شما با موفقیت ثبت شد. به‌زودی با شما تماس می‌گیریم.", true);
      form.reset();
    } catch (error) {
      showStatus(form, "ثبت سفارش انجام نشد. لطفاً دوباره تلاش کنید یا از طریق تلگرام پیام بدهید.", false);
    } finally {
      sending = false;
      if (button) { button.disabled = false; button.textContent = "ثبت سفارش"; }
    }
  }
  document.addEventListener("submit", function (event) {
    if (!isOrderForm(event.target)) return;
    event.preventDefault();
    event.stopPropagation();
    submitOrder(event.target);
  }, true);
  document.addEventListener("click", function (event) {
    var button = event.target.closest ? event.target.closest("button") : null;
    if (!button) return;
    var form = button.closest("form");
    if (!isOrderForm(form)) return;
    var label = button.textContent || "";
    if (label.indexOf("ثبت سفارش") === -1 && label.indexOf("ارسال") === -1) return;
    event.preventDefault();
    event.stopPropagation();
    submitOrder(form);
  }, true);
  renameButton();
  new MutationObserver(renameButton).observe(document.documentElement, { childList: true, subtree: true });
})();
