/**
 * Nabta (نَبْتَة) — Main Interactive Script (jQuery + Bootstrap + Toastr + Ajax)
 */
(function ($) {
  "use strict";

  // Fallback modal fragments ONLY used if browser blocks file:// XHR requests
  var LOCAL_MODAL_FALLBACK = {
    watering:
      '<p class="nabta-modal-intro">لا تسقِ وفق التقويم وحده؛ افحص التربة أولاً.</p>' +
      '<ol class="nabta-modal-steps">' +
      "<li>المس سطح التربة وتحقق من رطوبتها بأصبعك.</li>" +
      "<li>اسقِ ببطء حتى يخرج الماء من فتحات التصريف.</li>" +
      "<li>أفرغ الصحن أسفل الأصيص حتى لا تبقى الجذور في الماء.</li>" +
      "</ol>" +
      '<button type="button" class="btn-nabta-primary btn-nabta-sm" data-bs-dismiss="modal">فهمت</button>',

    placement:
      '<p class="nabta-modal-intro">الضوء غير المباشر يكفي لمعظم النباتات الداخلية.</p>' +
      '<ol class="nabta-modal-steps">' +
      "<li>ضع النبتة قرب نافذة مضيئة، بعيداً عن الشمس الحادة.</li>" +
      "<li>استخدم ستارة خفيفة إذا كانت الشمس قوية.</li>" +
      "<li>راقب الأوراق: النمو المائل نحو النافذة قد يعني حاجة إلى ضوء أكثر.</li>" +
      "</ol>" +
      '<button type="button" class="btn-nabta-primary btn-nabta-sm" data-bs-dismiss="modal">فهمت</button>',

    monstera:
      '<p class="nabta-modal-intro">نبتة استوائية بأوراق كبيرة مشقّقة تضيف حضوراً مميزاً لأي غرفة.</p>' +
      '<div class="nabta-modal-meta-grid">' +
      '<div class="nabta-modal-meta-box"><small>الإضاءة</small><strong>ضوء ساطع غير مباشر</strong></div>' +
      '<div class="nabta-modal-meta-box"><small>الريّ</small><strong>عند جفاف أول ٣–٥ سم</strong></div>' +
      "</div>" +
      '<ol class="nabta-modal-steps">' +
      "<li>امسح الأوراق بقطعة قماش رطبة لإزالة الغبار ومساعدتها على التنفس.</li>" +
      "<li>أدِر الأصيص ربع دورة أسبوعياً لتنمو الأوراق بشكل متوازن.</li>" +
      "<li>تجنّب تعريضها للشمس المباشرة في منتصف النهار.</li>" +
      "</ol>" +
      '<button type="button" class="btn-nabta-primary btn-nabta-sm" data-bs-dismiss="modal">فهمت</button>',

    sansevieria:
      '<p class="nabta-modal-intro">نبتة عمودية قوية تتحمّل الإضاءة الخافتة وتناسب المكاتب وزوايا المنزل.</p>' +
      '<div class="nabta-modal-meta-grid">' +
      '<div class="nabta-modal-meta-box"><small>الإضاءة</small><strong>متوسطة، وتتحمّل الخافتة</strong></div>' +
      '<div class="nabta-modal-meta-box"><small>الريّ</small><strong>بعد جفاف التربة تماماً</strong></div>' +
      "</div>" +
      '<ol class="nabta-modal-steps">' +
      "<li>تأكّد من جفاف التربة بالكامل قبل كل ريّة لتجنّب تعفّن الجذور.</li>" +
      "<li>استخدم تربة خفيفة جيدة التصريف.</li>" +
      "<li>قلّل الريّ إلى النصف خلال فصل الشتاء.</li>" +
      "</ol>" +
      '<button type="button" class="btn-nabta-primary btn-nabta-sm" data-bs-dismiss="modal">فهمت</button>',

    pothos:
      '<p class="nabta-modal-intro">نبتة متدلية سريعة النمو، مثالية للمبتدئين وللرفوف العالية.</p>' +
      '<div class="nabta-modal-meta-grid">' +
      '<div class="nabta-modal-meta-box"><small>الإضاءة</small><strong>متوسطة غير مباشرة</strong></div>' +
      '<div class="nabta-modal-meta-box"><small>الريّ</small><strong>عند جفاف سطح التربة</strong></div>' +
      "</div>" +
      '<ol class="nabta-modal-steps">' +
      "<li>اسقِ عندما يجفّ أعلى ٢–٣ سم من التربة وتبدو الأوراق أقل تماسكاً.</li>" +
      "<li>يمكن تقليم الأطراف الطويلة بسهولة لتحفيز نمو أكثر كثافة.</li>" +
      "<li>تستجيب جيداً للإضاءة المتوسطة وتتحمّل التغيّرات البسيطة.</li>" +
      "</ol>" +
      '<button type="button" class="btn-nabta-primary btn-nabta-sm" data-bs-dismiss="modal">فهمت</button>'
  };

  function configureToastr() {
    if (typeof window.toastr === "undefined") {
      return;
    }
    window.toastr.options = {
      closeButton: true,
      debug: false,
      newestOnTop: true,
      progressBar: false,
      positionClass: "toast-bottom-right",
      preventDuplicates: false,
      showDuration: "250",
      hideDuration: "250",
      timeOut: "4500",
      extendedTimeOut: "1500",
      showEasing: "swing",
      hideEasing: "linear",
      showMethod: "fadeIn",
      hideMethod: "fadeOut"
    };
  }

  function notify(type, message, title) {
    if (typeof window.toastr !== "undefined" && typeof window.toastr[type] === "function") {
      window.toastr[type](message, title);
    }
  }

  /**
   * Initialize WowSlider on Home page and keep hero editorial text synchronized
   */
  function initHeroWowSlider() {
    var $ws = $("#wowslider-container1");
    if (!$ws.length || typeof $.fn.wowSlider !== "function") {
      return;
    }

    var $heroCopy = $("#heroCopyBlock");
    var $heroTitle = $("#heroTitle");
    var $heroSubtitle = $("#heroSubtitle");
    var $heroCounter = $("#heroCounter");

    $ws.wowSlider({
      effect: "fade",
      duration: 750,
      delay: 6000,
      autoPlay: true,
      stopOnHover: true,
      startSlide: 0,
      onBeforeStep: function (index, total, $activeSlide) {
        var titleHtml = $activeSlide.data("title");
        var subtitleText = $activeSlide.data("subtitle");
        var counterLabel =
          String(index + 1).padStart(2, "0") + " / " + String(total).padStart(2, "0");

        if ($heroCounter.length) {
          $heroCounter.text(counterLabel);
        }

        if ($heroCopy.length && titleHtml && subtitleText) {
          $heroCopy.addClass("is-updating");
          window.setTimeout(function () {
            $heroTitle.html(titleHtml);
            $heroSubtitle.text(subtitleText);
            $heroCopy.removeClass("is-updating");
          }, 130);
        }
      }
    });

    var api = $ws.data("wowSlider");
    if (api) {
      $("#heroNextBtn").on("click", function () {
        api.next();
      });
      $("#heroPrevBtn").on("click", function () {
        api.prev();
      });
    }
  }

  /**
   * Ajax Bootstrap Modal Loader ($.ajax fetches HTML fragments dynamically)
   */
  function initAjaxModals() {
    var modalEl = document.getElementById("nabtaModal");
    if (!modalEl || typeof window.bootstrap === "undefined") {
      return;
    }

    var bsModal = window.bootstrap.Modal.getOrCreateInstance(modalEl);
    var $modalTitle = $("#nabtaModalLabel");
    var $modalBody = $("#nabtaModalBody");

    $(document).on("click", "[data-ajax-modal]", function (e) {
      e.preventDefault();
      var $btn = $(this);
      var url = $btn.data("ajax-modal");
      var title = $btn.data("modal-title") || "نصائح العناية";
      var fallbackKey = $btn.data("fallback-key");

      $modalTitle.text(title);
      $modalBody.html(
        '<div class="text-center py-4 text-muted">' +
          '<div class="spinner-border spinner-border-sm text-success mb-2" role="status"></div>' +
          '<p class="mb-0 small">جاري تحميل المحتوى...</p>' +
          "</div>"
      );
      bsModal.show();

      $.ajax({
        url: url,
        method: "GET",
        dataType: "html",
        cache: true
      })
        .done(function (htmlResponse) {
          $modalBody.html(htmlResponse);
        })
        .fail(function () {
          if (fallbackKey && LOCAL_MODAL_FALLBACK[fallbackKey]) {
            $modalBody.html(LOCAL_MODAL_FALLBACK[fallbackKey]);
          } else {
            $modalBody.html(
              '<p class="text-danger mb-0">تعذّر تحميل تفاصيل النصيحة. يرجى فتح الموقع عبر خادم محلي أو GitHub Pages.</p>'
            );
          }
        });
    });
  }

  /**
   * Plant Library Category Filter (plants.html)
   */
  function initPlantFilter() {
    var $buttons = $(".filter-pill-btn");
    if (!$buttons.length) {
      return;
    }

    $buttons.on("click", function () {
      var $this = $(this);
      var filter = $this.data("filter");

      $buttons.removeClass("active").attr("aria-pressed", "false");
      $this.addClass("active").attr("aria-pressed", "true");

      var $cards = $(".plant-card-item");
      if (filter === "all") {
        $cards.stop(true, true).fadeIn(220);
      } else {
        $cards.each(function () {
          var $card = $(this);
          var cats = String($card.data("category") || "");
          if (cats.indexOf(filter) !== -1) {
            $card.stop(true, true).fadeIn(220);
          } else {
            $card.stop(true, true).fadeOut(160);
          }
        });
      }
    });
  }

  /**
   * Validation Helpers
   */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email).trim());
  }

  function setFieldState($input, valid, customErrorText) {
    var $msg = $input.siblings(".invalid-feedback-msg");
    if (valid) {
      $input.removeClass("is-invalid").addClass("is-valid");
      $msg.removeClass("show");
    } else {
      $input.removeClass("is-valid").addClass("is-invalid");
      if (customErrorText) {
        $msg.text(customErrorText);
      }
      $msg.addClass("show");
    }
    return valid;
  }

  /**
   * Contact Form Validation + Toastr Toast (contact.html)
   */
  function initContactForm() {
    var $form = $("#contactForm");
    if (!$form.length) {
      return;
    }

    var $name = $("#contactName");
    var $email = $("#contactEmail");
    var $subject = $("#contactSubject");
    var $message = $("#contactMessage");

    function validateContact(showErrors) {
      var vName = $.trim($name.val()).length >= 2;
      var vEmail = isValidEmail($email.val());
      var vSubject = $.trim($subject.val()).length >= 3;
      var vMessage = $.trim($message.val()).length >= 8;

      if (showErrors) {
        setFieldState($name, vName);
        setFieldState($email, vEmail);
        setFieldState($subject, vSubject);
        setFieldState($message, vMessage);
      }
      return vName && vEmail && vSubject && vMessage;
    }

    $form.find("input, textarea").on("input blur", function () {
      if ($form.data("submitted")) {
        validateContact(true);
      }
    });

    $form.on("submit", function (e) {
      e.preventDefault();
      $form.data("submitted", true);

      if (!validateContact(true)) {
        notify("error", "يرجى التحقق من الحقول المطلوبة قبل الإرسال.", "بيانات غير مكتملة");
        return;
      }

      $form[0].reset();
      $form.data("submitted", false);
      $form.find(".is-valid, .is-invalid").removeClass("is-valid is-invalid");
      $form.find(".invalid-feedback-msg").removeClass("show");

      notify("success", "شكراً لتواصلك مع نبتة.", "تم إرسال رسالتك");
    });
  }

  /**
   * Login Form Validation + Toastr Toast (login.html)
   */
  function initLoginForm() {
    var $form = $("#loginForm");
    if (!$form.length) {
      return;
    }

    var $email = $("#loginEmail");
    var $password = $("#loginPassword");

    function validateLogin() {
      var vEmail = setFieldState($email, isValidEmail($email.val()));
      var vPass = setFieldState($password, $.trim($password.val()).length >= 1);
      return vEmail && vPass;
    }

    $form.find("input").on("input blur", function () {
      if ($form.data("submitted")) {
        validateLogin();
      }
    });

    $form.on("submit", function (e) {
      e.preventDefault();
      $form.data("submitted", true);

      if (!validateLogin()) {
        notify("error", "تحقق من البريد الإلكتروني وكلمة المرور.", "تعذّر تسجيل الدخول");
        return;
      }

      notify("success", "مرحباً بعودتك إلى مفكرة نبتة.", "تم تسجيل الدخول بنجاح");
    });
  }

  /**
   * Sign Up Form Validation + Toastr Toast (signup.html)
   */
  function initSignupForm() {
    var $form = $("#signupForm");
    if (!$form.length) {
      return;
    }

    var $name = $("#signupName");
    var $email = $("#signupEmail");
    var $password = $("#signupPassword");
    var $confirm = $("#signupConfirm");

    function validateSignup() {
      var vName = setFieldState($name, $.trim($name.val()).length >= 2);
      var vEmail = setFieldState($email, isValidEmail($email.val()));
      var passVal = String($password.val());
      var vPass = setFieldState($password, passVal.length >= 8);
      var vConfirm = setFieldState(
        $confirm,
        String($confirm.val()).length > 0 && String($confirm.val()) === passVal
      );
      return vName && vEmail && vPass && vConfirm;
    }

    $form.find("input").on("input blur", function () {
      if ($form.data("submitted")) {
        validateSignup();
      }
    });

    $form.on("submit", function (e) {
      e.preventDefault();
      $form.data("submitted", true);

      if (!validateSignup()) {
        notify("error", "يرجى تصحيح الحقول المظلّلة باللون الأحمر.", "تحقق من البيانات");
        return;
      }

      $form[0].reset();
      $form.data("submitted", false);
      $form.find(".is-valid, .is-invalid").removeClass("is-valid is-invalid");
      $form.find(".invalid-feedback-msg").removeClass("show");

      notify("success", "أهلاً بك في نبتة! يمكنك الآن حفظ ملاحظات العناية بنباتاتك.", "تم إنشاء حسابك بنجاح");
    });
  }

  /**
   * Optional quick-toast trigger button (e.g., Care Guide checklist button)
   */
  function initQuickToastTriggers() {
    $(document).on("click", "[data-toast-message]", function () {
      var msg = $(this).data("toast-message");
      var title = $(this).data("toast-title") || "نبتة";
      notify("success", msg, title);
    });
  }

  $(function () {
    configureToastr();
    initHeroWowSlider();
    initAjaxModals();
    initPlantFilter();
    initContactForm();
    initLoginForm();
    initSignupForm();
    initQuickToastTriggers();
  });
})(jQuery);
